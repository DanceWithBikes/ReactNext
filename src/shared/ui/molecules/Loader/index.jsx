"use client";

import { Box, CircularProgress, Typography, Backdrop } from "@mui/material";

/**
 * Универсальный лоадер.
 * props:
 * - fullscreen: boolean — перекрытие всего экрана
 * - size: number — размер спиннера
 * - message: string — подпись под спиннером
 */
export default function Loader({ fullscreen = false, size = 32, message }) {
  if (fullscreen) {
    return (
      <Backdrop open sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
        <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
          <CircularProgress size={size} />
          {message && <Typography>{message}</Typography>}
        </Box>
      </Backdrop>
    );
  }

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      py={2}
      gap={2}
    >
      <CircularProgress size={size} />
      {message && <Typography variant="body2">{message}</Typography>}
    </Box>
  );
}