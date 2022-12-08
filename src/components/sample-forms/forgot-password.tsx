import React from "react";
import Router from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { InputWrapper } from "components/react-hook-form/input-wrapper";
import { Label } from "components/react-hook-form/label";
import { ErrorMessage } from "components/react-hook-form/error-message";
import { Input } from "components/react-hook-form/input";
import baseUrl from "../../utils/baseUrl";
import { handleForgotPassword } from "../../utils/auth";
import catchErrors from "../../utils/catchErrors";
import axios from "axios";
import swal from "sweetalert";

export type FormProps = {
  email: string;
};

const INITIAL_USER_RESET_PW = {
  email: "",
};

const Index: React.FC = () => {
  const [user, setUser] = React.useState(INITIAL_USER_RESET_PW);
  const [disabled, setDisabled] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const methods = useForm<FormProps>({
    defaultValues: {
      email: "",
    },
  });
  const {
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = methods;

  React.useEffect(() => {
    const isUser = Object.values(user).every((el) => Boolean(el));
    isUser ? setDisabled(false) : setDisabled(true);
  }, [user]);

  const onSubmit = async (data: FormProps) => {
    //eslint-disable-next-line
    event.preventDefault();
    try {
      setLoading(true);
      setDisabled(true);
      setError("");
      const url = `${baseUrl}/api/forgotPassword`;
      const payload = { ...user };
      const response = await axios.post(url, payload);
      handleForgotPassword(response.data);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setError(error.data);
      catchErrors(error, setError);
      setDisabled(true);
      return false;
    } finally {
      swal(
        "Email Sent!",
        "Check your email and click the link inside.",
        "success"
      );
      Router.push("/");
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-y-1 gap-x-2 sm:grid-cols-12">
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
