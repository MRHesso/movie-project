import { TextField, FormControl, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";

function SelectFields({ label, name, control, errors }) {
  const [listCountries, setListCountries] = useState([]);

  const Countries = listCountries.map((item) => item.name.common).sort();

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all")
      .then((res) => res.json())
      .then((data) => setListCountries(data));
  }, []);

  return (
    <FormControl fullWidth sx={{ mb: "1rem", bgcolor: "white" }}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            select
            required
            label={label}
            variant="filled"
            error={!!errors[name]} // إظهار الخطأ
            helperText={errors[name] ? errors[name].message : ""} // إظهار رسالة الخطأ
          >
            {Countries.map((country) => (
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
