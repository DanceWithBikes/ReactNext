"use client";

import React, { useState, useEffect } from "react";
import { Container, Card, CardContent, Stack, TextField, Button, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useUnit } from "effector-react";
import { $query, changeQuery } from "@features/repositories/model/repositories.model";

export const  RepositoriesSearch = () => {
  const [query, update] = useUnit([$query, changeQuery]);
  const [input, setInput] = useState(query);

  useEffect(() => setInput(query), [query]);

  const onSubmit = (e) => {
    e.preventDefault();
    update(input.trim());
  };

  return (
    <Container maxWidth="sm">
      <Card variant="outlined">
        <CardContent>
          <form onSubmit={onSubmit}>
            <Stack direction="row" spacing={1}>
              <TextField
                fullWidth
                label="Search GitHub Repos"
                value={input}
                required
                onChange={(e) => setInput(e.target.value)}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <Button type="submit" variant="contained">
                Search
              </Button>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}