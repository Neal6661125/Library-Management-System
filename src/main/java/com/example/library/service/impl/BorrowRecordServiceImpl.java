package com.example.library.service.impl;

import com.example.library.dto.BorrowRecordQuery;
import com.example.library.dto.BorrowRequest;
import com.example.library.dto.ReturnRequest;
import com.example.library.entity.BookCopy;
import com.example.library.entity.BorrowRecord;
import com.example.library.entity.Organization;
import com.example.library.entity.Person;
import com.example.library.entity.SystemParameter;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.BookCopyMapper;
import com.example.library.mapper.BorrowRecordMapper;
import com.example.library.mapper.OrganizationMapper;
import com.example.library.mapper.PersonMapper;
import com.example.library.mapper.SystemParameterMapper;
import com.example.library.service.BorrowRecordService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;

@Service
public class BorrowRecordServiceImpl implements BorrowRecordService {

    private final BorrowRecordMapper borrowRecordMapper;
    private final PersonMapper personMapper;
    private final OrganizationMapper organizationMapper;
    private final BookCopyMapper bookCopyMapper;
    private final SystemParameterMapper parameterMapper;

    public BorrowRecordServiceImpl(
            BorrowRecordMapper borrowRecordMapper,
            PersonMapper personMapper,
            OrganizationMapper organizationMapper,
            BookCopyMapper bookCopyMapper,
            SystemParameterMapper parameterMapper) {
        this.borrowRecordMapper = borrowRecordMapper;
        this.personMapper = personMapper;
        this.organizationMapper = organizationMapper;
        this.bookCopyMapper = bookCopyMapper;
        this.parameterMapper = parameterMapper;
    }

    @Override
    public List<BorrowRecord> listAll() {
        return borrowRecordMapper.selectAll();
    }

    @Override
    public BorrowRecord getById(Long id) {
        BorrowRecord record = borrowRecordMapper.selectById(id);
        if (record == null) {
            throw new BusinessException(404, "借阅记录不存在");
        }
        return record;
    }

    @Override
    public List<BorrowRecord> search(BorrowRecordQuery query) {
        return borrowRecordMapper.selectByCondition(query);
    }

    /**
     * 从系统参数表读取整数参数，找不到则返回默认值
     */
    private int getParamInt(String paramName, int defaultValue) {
        SystemParameter param = parameterMapper.selectByName(paramName);
        if (param == null || param.getParamValue() == null) {
            return defaultValue;
        }
        try {
            return Integer.parseInt(param.getParamValue());
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    /**
     * 根据单位+姓名匹配人员，同名时用手机后四位区分
     */
    private Person matchPerson(Long organizationId, String name,
                               String phoneLast4) {
        if (organizationId == null) {
            throw new BusinessException(400, "所属单位不能为空");
        }
        if (name == null || name.trim().isEmpty()) {
            throw new BusinessException(400, "姓名不能为空");
        }

        List<Person> candidates = personMapper.selectByOrgAndName(
                organizationId, name.trim());

        if (candidates.isEmpty()) {
            throw new BusinessException(400,
                    "未匹配到人员信息，如需操作请联系管理员，感谢您的理解！");
        }

        if (candidates.size() == 1) {
            return candidates.get(0);
        }

        // 同名多人，需要手机后四位
        if (phoneLast4 == null || phoneLast4.trim().isEmpty()) {
            throw new BusinessException(400,
                    "存在同名人员，请提供手机号后四位进行验证");
        }

        for (Person p : candidates) {
            String phone = p.getPhone();
            if (phone != null && phone.length() >= 4
                    && phone.endsWith(phoneLast4.trim())) {
                return p;
            }
        }

        throw new BusinessException(400,
                "手机号后四位不匹配，请核实");
    }

    @Override
    @Transactional
    public List<BorrowRecord> borrow(
            BorrowRequest request) {
        if (request == null) {
            throw new BusinessException(400, "借书请求不能为空");
        }

        if (request.getBookCopyIds() == null
                || request.getBookCopyIds().isEmpty()) {
            throw new BusinessException(400, "请选择要借阅的图书");
        }

        Person person = matchPerson(
                request.getOrganizationId(),
                request.getName(),
                request.getPhoneLast4());

        if (!Integer.valueOf(1).equals(person.getStatus())) {
            throw new BusinessException(400, "借阅人员已停用，不能借书");
        }

        Organization organization = organizationMapper.selectById(
                person.getOrganizationId());

        if (organization == null) {
            throw new BusinessException(400, "借阅人员所属单位不存在");
        }

        if (!Integer.valueOf(1).equals(organization.getStatus())) {
            throw new BusinessException(400, "借阅人员所属单位已停用");
        }

        if (new HashSet<>(request.getBookCopyIds()).size() != request.getBookCopyIds().size()) {
            throw new BusinessException(400, "不能重复选择同一本图书");
        }

        int overdueCount = borrowRecordMapper.countOverdueByPersonId(
                person.getId());
        if (overdueCount > 0) {
            throw new BusinessException(400, "存在逾期未归还图书，不能继续借书");
        }

        int currentBorrowCount = borrowRecordMapper
                .countUnreturnedByPersonId(person.getId());
        int borrowLimit = getParamInt("borrow_limit", 2);
        if (currentBorrowCount + request.getBookCopyIds().size() > borrowLimit) {
            throw new BusinessException(400,
                    "每人最多同时借阅" + borrowLimit + "本图书");
        }

        List<BorrowRecord> createdRecords = new ArrayList<>();
        for (Long bookCopyId : request.getBookCopyIds()) {
            BookCopy bookCopy = bookCopyMapper.selectById(bookCopyId);

            if (bookCopy == null) {
                throw new BusinessException(400, "实体图书不存在");
            }

            if (!Integer.valueOf(0).equals(
                    bookCopy.getPhysicalStatus())) {
                throw new BusinessException(
                        400, "实体图书状态异常，不能借阅");
            }

            if (!Integer.valueOf(1).equals(
                    bookCopy.getShelvingStatus())) {
                throw new BusinessException(
                        400, "实体图书未在架，不能借阅");
            }

            if (!Integer.valueOf(0).equals(
                    bookCopy.getBorrowingStatus())) {
                throw new BusinessException(
                        400, "实体图书已借出，不能重复借阅");
            }

            BorrowRecord record = new BorrowRecord();

            LocalDateTime borrowTime = LocalDateTime.now();

            record.setPersonId(person.getId());
            record.setOrganizationId(organization.getId());
            record.setBookCopyId(bookCopy.getId());

            record.setBorrowTime(borrowTime);
            int borrowDays = getParamInt("borrow_days", 15);
            record.setDueTime(borrowTime.plusDays(borrowDays));

            record.setBorrowShelfId(bookCopy.getShelfId());
            record.setBorrowShelfLayer(bookCopy.getShelfLayer());

            record.setStatus(0);
            record.setRenewCount(0);

            int updatedRows = bookCopyMapper.markAsBorrowedIfAvailable(
                    bookCopy.getId());

            if (updatedRows == 0) {
                throw new BusinessException(
                        400, "图书状态已发生变化，请重新选择");
            }

            borrowRecordMapper.insert(record);
            createdRecords.add(record);
        }

        return createdRecords;
    }

    @Override
    @Transactional
    public List<BorrowRecord> returnBooks(ReturnRequest request) {
        if (request == null) {
            throw new BusinessException(400, "还书请求不能为空");
        }
        if (request.getBorrowRecordIds() == null
                || request.getBorrowRecordIds().isEmpty()) {
            throw new BusinessException(400, "请选择要归还的借阅记录");
        }
        if (request.getShelfId() == null
                || request.getShelfLayer() == null) {
            throw new BusinessException(400, "归还书架和层号不能为空");
        }

        Person person = matchPerson(
                request.getOrganizationId(),
                request.getName(),
                request.getPhoneLast4());

        if (new HashSet<>(request.getBorrowRecordIds()).size() != request.getBorrowRecordIds().size()) {
            throw new BusinessException(400, "不能重复选择同一条借阅记录");
        }

        List<BorrowRecord> returnedRecords = new ArrayList<>();

        for (Long recordId : request.getBorrowRecordIds()) {
            BorrowRecord record = borrowRecordMapper.selectById(recordId);

            if (record == null) {
                throw new BusinessException(400, "借阅记录不存在");
            }
            if (!person.getId().equals(record.getPersonId())) {
                throw new BusinessException(400, "借阅记录不属于当前人员");
            }
            if (Integer.valueOf(2).equals(record.getStatus())) {
                throw new BusinessException(400, "该图书已经归还");
            }
            if (!request.getShelfId().equals(record.getBorrowShelfId())
                    || !request.getShelfLayer().equals(
                            record.getBorrowShelfLayer())) {
                throw new BusinessException(
                        400, "图书必须归还到借出时的原书架和原层号");
            }

            record.setActualReturnTime(LocalDateTime.now());
            record.setReturnShelfId(request.getShelfId());
            record.setReturnShelfLayer(request.getShelfLayer());
            record.setStatus(2);

            int updatedRows = borrowRecordMapper.updateReturned(record);

            if (updatedRows == 0) {
                throw new BusinessException(
                        400, "借阅记录状态已发生变化，请重新操作");
            }

            int restoredRows = bookCopyMapper.markAsAvailable(
                    record.getBookCopyId());

            if (restoredRows == 0) {
                throw new BusinessException(
                        400, "实体图书状态恢复失败");
            }

            returnedRecords.add(record);
        }

        return returnedRecords;
    }

    @Override
    @Transactional
    public BorrowRecord renew(Long id) {
        if (id == null) {
            throw new BusinessException(400, "借阅记录ID不能为空");
        }

        BorrowRecord record = getById(id);

        if (Integer.valueOf(2).equals(record.getStatus())) {
            throw new BusinessException(400, "已归还的图书不能续借");
        }
        if (Integer.valueOf(1).equals(record.getStatus())
                || record.getDueTime() == null
                || record.getDueTime().isBefore(LocalDateTime.now())) {
            throw new BusinessException(400, "已逾期的图书不能续借");
        }
        if (!Integer.valueOf(0).equals(record.getRenewCount())) {
            throw new BusinessException(400, "每笔借阅最多续借一次");
        }

        int renewalDays = getParamInt("renewal_days", 15);
        record.setDueTime(
                record.getDueTime().plusDays(renewalDays));

        int updatedRows = borrowRecordMapper.updateRenewed(record);

        if (updatedRows == 0) {
            throw new BusinessException(
                    400, "续借失败，记录状态可能已经变化");
        }

        return getById(id);
    }

    @Override
    @Transactional
    public int refreshOverdueStatus() {
        int updatedRecords = borrowRecordMapper.updateOverdueStatus();

        bookCopyMapper.markOverdueBorrowedCopies();

        return updatedRecords;
    }

}
