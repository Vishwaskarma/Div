"use client";

import { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { helmets } from "@/data/helmets";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  helmetId: "",
  message: "",
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 0,
  },
};

export default function EnquiryForm({ initialHelmetId = "", onSuccess, compact = false }) {
  const [form, setForm] = useState({ ...initialForm, helmetId: initialHelmetId });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  useEffect(() => {
    setForm((f) => ({ ...f, helmetId: initialHelmetId || "" }));
  }, [initialHelmetId]);

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Naam daaliye";
    if (!form.phone.trim()) next.phone = "Phone number daaliye";
    else if (!/^\d{10}$/.test(form.phone.trim())) next.phone = "10-digit number daaliye";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email daaliye";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(initialForm);
      onSuccess?.();
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center text-center py-10 gap-3">
        <CheckCircleOutlineIcon sx={{ fontSize: 48, color: "#1A1A1A" }} />
        <h3 className="font-display text-2xl text-ink">Enquiry bhej di gayi</h3>
        <p className="text-muted text-sm max-w-xs">
          Humari team 24 ghante ke andar aapko call/email karegi.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-[11px] tracking-widest2 uppercase bg-accent text-white px-6 py-3 hover:bg-accent/85 transition-colors"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {!compact && (
        <p className="text-muted text-sm">Apni details daaliye, hum jaldi contact karenge.</p>
      )}

      <TextField
        label="Full name"
        value={form.name}
        onChange={handleChange("name")}
        error={!!errors.name}
        helperText={errors.name}
        fullWidth
        size="small"
        sx={fieldSx}
      />

      <TextField
        label="Phone number"
        value={form.phone}
        onChange={handleChange("phone")}
        error={!!errors.phone}
        helperText={errors.phone}
        fullWidth
        size="small"
        inputProps={{ inputMode: "numeric" }}
        sx={fieldSx}
      />

      <TextField
        label="Email (optional)"
        value={form.email}
        onChange={handleChange("email")}
        error={!!errors.email}
        helperText={errors.email}
        fullWidth
        size="small"
        sx={fieldSx}
      />

      <TextField
        select
        label="Helmet aap interested hain"
        value={form.helmetId}
        onChange={handleChange("helmetId")}
        fullWidth
        size="small"
        sx={fieldSx}
      >
        <MenuItem value="">General enquiry</MenuItem>
        {helmets.map((h) => (
          <MenuItem key={h.id} value={h.id}>
            {h.name} — ₹{h.price.toLocaleString("en-IN")}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        label="Message (optional)"
        value={form.message}
        onChange={handleChange("message")}
        fullWidth
        multiline
        minRows={3}
        size="small"
        sx={fieldSx}
      />

      {status === "error" && (
        <p className="text-accent text-sm font-medium">Kuch gadbad ho gayi, dobara try kariye.</p>
      )}

      <Button
        type="submit"
        variant="contained"
        disableElevation
        size="large"
        disabled={status === "submitting"}
        sx={{
          mt: 1,
          py: 1.6,
          backgroundColor: "#1A1A1A",
          "&:hover": { backgroundColor: "#000000" },
        }}
      >
        {status === "submitting" ? (
          <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
        ) : (
          "Send Enquiry"
        )}
      </Button>
    </form>
  );
}
