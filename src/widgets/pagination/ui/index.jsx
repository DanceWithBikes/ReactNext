"use client";

import React from 'react';
import MUIPagination from '@mui/material/Pagination';


export const Pagination = ({ page, setPage, totalCount }) => {
  if (!totalCount) return null;

  const handleChange = (_, val) => {
    setPage(val)
  }

  return (
    <MUIPagination
      sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
      page={page}
      count={Math.ceil(totalCount / 3)}
      onChange={handleChange}
      color='primary'
    />
  )
}