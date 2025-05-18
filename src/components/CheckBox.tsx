import { Checkbox, FormControlLabel, Typography } from "@mui/material";
import { Controller } from "react-hook-form";

function CheckBox({ name, control, errors }) {
  return (
    <>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          return (
            <>
              <FormControlLabel
                control={<Checkbox {...field} defaultChecked />}
                label="I Agree to Terms and Privacy Policy"
              />
              {errors[name] && (
                <Typography color="error" variant="body2">
                  {errors[name].message}
                </Typography>
              )}
            </>
          );
        }}
      />
    </>
  );
}

export default CheckBox;
