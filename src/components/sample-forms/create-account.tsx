import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import axios from "axios";
import { parseCookies } from "nookies";
import Router from "next/router";
import { InputWrapper } from "components/react-hook-form/input-wrapper";
import { Label } from "components/react-hook-form/label";
import { ErrorMessage } from "components/react-hook-form/error-message";
import { Input } from "components/react-hook-form/input";
import { Checkbox } from "components/react-hook-form/checkbox";
import { handleLogin } from "../../utils/auth";
import catchErrors from "../../utils/catchErrors";
import baseUrl from "../../utils/baseUrl";

export type FormProps = {
  username: string;
  email: string;
  password: string;
  termsOfService: boolean;
  privacyPolicy: boolean;
  optin: boolean;
};

const Index: React.FC = () => {
  const [loading, setLoading] = React.useState(false);
  const [disabled, setDisabled] = React.useState(true);
  const [termsOfService, setTermsOfService] = React.useState(false);
  const [privacyPolicy, setPrivacyPolicy] = React.useState(false);
  const [optin, setOptin] = React.useState(false);
  const [error, setError] = React.useState("");
  const [token, setToken] = React.useState("");
  const [success, setSuccess] = React.useState(true);

  const methods = useForm<FormProps>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      termsOfService: false,
      privacyPolicy: false,
      optin: true,
    },
  });
  const {
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = methods;

  const onSubmit = async (data: FormProps) => {
    try {
      setLoading(true);
      setDisabled(true);
      setError("");
      if (!token) {
        const url = `${baseUrl}/api/signup`;
        //user._fprom_track = this.props._fprom_track;
        //user.coupon = this.state.coupon;

        //user.promoId = this.state.promoId;
        const payload = { ...data };
        const response = await axios.post(url, payload);

        setToken(response.data);
        handleLogin(response.data, "/train", true);
      } else {
        console.log({ token });
        handleLogin(token, "/train", true);
      }
    } catch (error) {
      setLoading(false);
      setDisabled(true);
      setSuccess(false);
      catchErrors(error, setError);
      return false;
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-y-2 gap-x-2 sm:grid-cols-12">
            <InputWrapper outerClassName="sm:col-span-12">
              <Label id="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                rules={{ required: "Please enter a valid email" }}
              />
              {errors?.email?.message && (
                <ErrorMessage>{errors.email.message}</ErrorMessage>
              )}
            </InputWrapper>

            <InputWrapper outerClassName="sm:col-span-12">
              <Label id="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                rules={{
                  required: "Please enter a password",
                  minLength: {
                    value: 4,
                    message: "Your password should have at least 4 characters",
                  },
                  // maxLength: {
                  //   value: 8,
                  //   message:
                  //     "Your password should have no more than 8 characters",
                  // },
                }}
              />
              {errors?.password?.message && (
                <ErrorMessage>{errors.password.message}</ErrorMessage>
              )}
            </InputWrapper>
            <InputWrapper outerClassName="sm:col-span-12 ">
              <label className="float-left pr-2">
                Terms of Service
                <InputWrapper outerClassName="sm:col-span-12 float-left">
                  <Checkbox
                    id="terms-of-service"
                    name="termsOfService"
                    label=""
                    rules={{
                      required: " Please agree to our terms of service",
                    }}
                  />
                </InputWrapper>
              </label>
              {errors?.termsOfService?.message && (
                <ErrorMessage>{errors.termsOfService.message}</ErrorMessage>
              )}
            </InputWrapper>
            <InputWrapper outerClassName="sm:col-span-12">
              <label className="float-left pr-2">
                Privacy Policy
                <InputWrapper outerClassName="sm:col-span-12 float-left">
                  <Checkbox
                    id="privacy-policy"
                    name="privacyPolicy"
                    label=""
                    rules={{
                      required: " Please agree to our privacy policy",
                    }}
                  />
                </InputWrapper>
              </label>
              {errors?.privacyPolicy?.message && (
                <ErrorMessage>{errors.privacyPolicy.message}</ErrorMessage>
              )}
            </InputWrapper>
          </div>
        </div>

        <div className="flex justify-start space-x-2">
          <button
            onClick={() => {
              reset();
            }}
            disabled={isSubmitting || loading}
            type="button"
            className="disabled:opacity-25 ripple-bg-blue-300 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:border-gray-700 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="disabled:opacity-25 ripple-bg-blue-300 inline-flex justify-center px-3 py-2 ml-3 text-sm font-medium text-white bg-blue-500 border border-transparent shadow-sm rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Submit
          </button>
        </div>
      </form>
    </FormProvider>
  );
};
export default Index;
