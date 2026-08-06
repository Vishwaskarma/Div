"use client";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import EnquiryForm from "./EnquiryForm";

export default function EnquiryModal({ open, onClose, selectedHelmet }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          backgroundColor: "#FFFFFF",
          backgroundImage: "none",
          border: "1px solid #E5E5E5",
          borderRadius: 0,
        },
      }}
    >
      <DialogTitle
        sx={{
          fontFamily: "var(--font-playfair)",
          fontSize: "1.5rem",
          color: "#1A1A1A",
          pr: 6,
          pt: 4,
          px: 4,
        }}
      >
        Send an Enquiry
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 16, top: 16, color: "#767676", borderRadius: 0 }}
          aria-label="Close"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 4, pb: 4 }}>
        <EnquiryForm key={open ? selectedHelmet?.id || "general" : "closed"} initialHelmetId={selectedHelmet?.id || ""} />
      </DialogContent>
    </Dialog>
  );
}
