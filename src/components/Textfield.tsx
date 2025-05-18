import { FormControl, TextField } from "@mui/material";
import { Controller } from "react-hook-form";

function Textfield({ name, control, errors, label, ...props }) {
  return (
    <FormControl fullWidth sx={{ mb: "1rem", bgcolor: "white" }}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => {
          console.log(errors.name?.message);
          return (
            <>
              <TextField
                {...field}
                // required
                label={label}
                // variant="filled"
                error={!!errors} // إظهار خطأ إذا كانت هناك أخطاء
                helperText={errors ? errors.name?.message : ""} // إظهار رسالة الخطأ
                {...props}
              />
              {error && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {error.message}
                </span>
              )}
            </>
          );
        }}
      />
    </FormControl>
  );
}

export default Textfield;
