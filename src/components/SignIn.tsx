import { useForm, Controller } from "react-hook-form";

import {
  Avatar,
  Box,
  Button,
  Container,
  InputAdornment,
  Typography,
} from "@mui/material";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import Textfield from "./Textfield";
import SelectFields from "./SelectFields";
import CheckBox from "./CheckBox";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  fullName: yup.string().required("you should write full name "),
  email: yup.string().required("you should write email "),
  mobilePhone: yup.string().required("you should write mobile phone "),
  country: yup.string().required("you should write mobile country "),
  password: yup.string().required("you should write mobile password "),
  confirmPassword: yup
    .string()
    .required("you should write mobile confirmPassword"),
});

function RegistrationForm() {
  const {
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      country: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      privacy: false,
    },
    resolver: yupResolver(schema),
  });
  console.log(errors);

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <Container>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          mt: "4rem",
          alignItems: "center",
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
          <HowToRegIcon />
        </Avatar>
        <Typography className="text-white" component={"h1"}>
          Sign up{" "}
        </Typography>

        <Box
          component={"form"}
          onSubmit={handleSubmit(onSubmit)}
          sx={{ width: "100%", mt: "2rem" }}
        >
          <Textfield
            errors={errors}
            control={control}
            label="FULL NAME"
            name="fullName"
          />
          <Textfield
            errors={errors}
            control={control}
            label="EMAIL"
            name="email"
          />
          <Textfield
            errors={errors}
            label="MOBILE PHONE"
            name="mobilePhone"
            control={control}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">+963</InputAdornment>
              ),
            }}
          />
          {/* <SelectFields
            errors={errors}
            label="COUNTRY"
            name="country"
            control={control}
          /> */}
          <Textfield
            errors={errors}
            label="PASSWORD"
            name="password"
            type="password"
            control={control}
          />
          <Textfield
            errors={errors}
            label="CONFIRM PASSWORD"
            name="confirmPassword"
            type="password"
            control={control}
          />
          <CheckBox errors={errors} control={control} name="privacy" />

          <Button
            type="submit"
            fullWidth
            varient="contained"
            sx={{
              mt: 3,
              mb: 2,
              bgcolor: "red",
              borderRadius: "20px",
            }}
          >
            Sign Up
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
export default RegistrationForm;
