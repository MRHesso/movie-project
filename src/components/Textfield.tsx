import { FormControl, TextField, TextFieldProps } from "@mui/material";
import {
  Controller,
  Control,
  FieldValues,
  Path,
  FieldErrors,
} from "react-hook-form";

type TextfieldProps<T extends FieldValues> = Omit<
  TextFieldProps,
  "name" | "error" | "helperText"
> & {
  name: Path<T>;
  control: Control<T>;
  errors: FieldErrors<T>;
  label: string;
};

function Textfield<T extends FieldValues>({
  name,
  control,
  errors,
  label,
  ...props
}: TextfieldProps<T>) {
  const fieldErrorMessage = errors[name]?.message;

  return (
    <FormControl fullWidth sx={{ mb: "1rem", bgcolor: "white" }}>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => {
          const message =
            error?.message ??
            (typeof fieldErrorMessage === "string" ? fieldErrorMessage : "");

          return (
            <>
              <TextField
                {...field}
                label={label}
                error={Boolean(error || fieldErrorMessage)}
                helperText={message}
                {...props}
              />
              {message && (
                <span style={{ color: "red", fontSize: "12px" }}>{message}</span>
              )}
            </>
          );
        }}
      />
    </FormControl>
  );
}

export default Textfield;
