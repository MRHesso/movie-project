import { TextField, FormControl, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";

type Props = {
  label: string;
  name: string;
  control: any;
  errors: Record<string, any>;
};

function SelectFields({ label, name, control, errors }: Props) {
  const [countries, setCountries] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all")
      .then((res) => res.json())
      .then((data) => {
        const sorted = data
          .map((item: any) => item.name?.common)
          .filter(Boolean)
          .sort();
        setCountries(sorted);
      });
  }, []);

  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            select
            required
            label={label}
            variant="outlined"
            error={!!errors[name]}
            helperText={errors[name]?.message || ""}
            InputLabelProps={{
              style: { color: "#fff" }, // لون اللابل أبيض
            }}
            sx={{
              backgroundColor: "rgba(0,0,0,0.6)", // خلفية شفافة داكنة
              borderRadius: "8px",
              input: { color: "#fff" }, // النص أبيض
              "& .MuiSelect-icon": { color: "#fff" }, // السهم أبيض
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#ccc",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#fff",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#fff",
              },
            }}
          >
            {countries.map((country) => (
              <MenuItem key={country} value={country}>
                {country}
              </MenuItem>
            ))}
          </TextField>
        )}
      />
    </FormControl>
  );
}

export default SelectFields;
