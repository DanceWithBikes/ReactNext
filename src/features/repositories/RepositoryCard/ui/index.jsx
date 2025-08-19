"use client";

import Link from "next/link";
import {
  Card, CardHeader, CardContent, CardActions,
  Typography, Chip, Stack, IconButton, Button, Tooltip
} from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function RepositoryCard({ repo }) {
  if (!repo) return null;

  const {
    full_name,
    description,
    stargazers_count,
    language,
    owner,
    name,
    html_url,
  } = repo;

  return (
    <Card
      variant="outlined"
      sx={{
        m: 1,
        width: "30%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
      }}
    >
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={700} noWrap>
            {full_name}
          </Typography>
        }
        subheader={
          <Stack direction="row" spacing={1} alignItems="center">
            <Stack direction="row" spacing={0.5} alignItems="center">
              <StarBorderIcon fontSize="small" />
              <Typography variant="body2">{stargazers_count}</Typography>
            </Stack>
            {language && <Chip size="small" label={language} />}
          </Stack>
        }
        sx={{ pb: 0.5 }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="body2" color="text.secondary">
          {description || "No description"}
        </Typography>
      </CardContent>

      <CardActions sx={{ pt: 0, px: 2, pb: 2 }}>
        <Button
          size="small"
          variant="contained"
          component={Link}
          href={`/repositories/${owner?.login}/${name}`}
        >
          Details
        </Button>
        <Tooltip title="Open on GitHub">
          <IconButton
            component="a"
            href={html_url}
            target="_blank"
            rel="noreferrer"
          >
            <OpenInNewIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}