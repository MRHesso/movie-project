import { Checkbox, FormControlLabel, Typography } from "@mui/material";
import {
  Controller,
  Control,
  FieldValues,
  Path,
  FieldErrors,
} from "react-hook-form";

type CheckBoxProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  errors: FieldErrors<T>;
};

function CheckBox<T extends FieldValues>({
  name,
  control,
  errors,
}: CheckBoxProps<T>) {
  const errorMessage = errors[name]?.message;

  return (
    <>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <>
            <FormControlLabel
              control={
                <Checkbox
                  {...field}
                  checked={Boolean(field.value)}
                />
              }
              label="I Agree to Terms and Privacy Policy"
            />
            {typeof errorMessage === "string" && errorMessage && (
              <Typography color="error" variant="body2">
                {errorMessage}
              </Typography>
            )}
          </>
        )}
      />
    </>
  );
}

export default CheckBox;
