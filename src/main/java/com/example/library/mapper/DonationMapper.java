package com.example.library.mapper;

import com.example.library.entity.Donation;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface DonationMapper {

    List<Donation> selectAll();

    Donation selectById(@Param("id") Long id);

    int insert(Donation donation);

    int updateStatus(@Param("id") Long id,
                     @Param("status") Integer status,
                     @Param("remark") String remark);

    int deleteById(@Param("id") Long id);
}
