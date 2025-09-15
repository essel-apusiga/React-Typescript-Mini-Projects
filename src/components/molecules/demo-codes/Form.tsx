import { useState } from "react";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Form() {
  const [data, setData] = useState<FormData | null>(null);
  const {
    register,
    reset,
    watch,
    formState: { errors, isSubmitSuccessful, isValidating,},
    handleSubmit,
  } = useForm<FormData>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (formData: FormData) => {
    setData(formData);
    reset(); // Reset form after successful submission
  };

  const name = watch("name");
  const email = watch("email");
  const message = watch("message");
  console.log(JSON.stringify({ name, email, message }, null, 2));

  return (
    <section className="w-full flex items-center justify-center text-black">
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-8">
        {/* Form Section */}
        <form
          className="flex-1 bg-white p-8 rounded-xl shadow-lg space-y-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h2>

          {/* Name Field */}
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your name"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Please enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Message Field */}
          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition resize-none ${
                errors.message ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your message"
              rows={5}
              {...register("message", { required: "Message is required" })}
            />
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200 cursor-pointer"
          >
            Submit
          </button>
        </form>

        {/* Table Section */}
        <div className="flex-1 w-full max-w-[600px] bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Submissions</h2>
          {isValidating && (
            <p className="text-yellow-500 font-medium mb-4">Validating form...</p>
          )}
          <div className="overflow-x-auto">
            <table
              className="w-full max-w-[800px] table-auto border-collapse"
              aria-label="Form Submissions"
            >
              <thead>
                <tr className="bg-gray-200 text-gray-700">
                  <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Message</th>
                </tr>
              </thead>
              <tbody>
                {isSubmitSuccessful && data ? (
                  <tr className="border-b hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-gray-600">{data.name}</td>
                    <td className="px-4 py-3 text-gray-600">{data.email}</td>
                    <td className="px-4 py-3 text-gray-600">{data.message}</td>
                  </tr>
                ) : (
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-center text-red-500">
                      No submissions yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {isSubmitSuccessful && (
            <p className="text-green-600 font-medium mt-4">Form submitted successfully!</p>
          )}

          <p className="text-sm flex items-end justify-center text-gray-600  ">Note: This is a demo form. No data is saved.</p>
        </div>
      </div>
    </section>
  );
}