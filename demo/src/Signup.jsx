import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("password", password);

    const response = await fetch("http://localhost/facebook-ui/demo/backend/signup.php", {
      method: "POST",
      body: data
    });

    const result = await response.text();
        if (result === "Account created successfully") {
      navigate("/home");
    } else {
      alert(result);
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center">

      <div className="w-full max-w-[510px] px-5 sm:px-0 py-6">

        {/* Back arrow */}
        <button
          onClick={() => navigate("/")}
          className="
            text-gray-600
            text-3xl
            leading-none
            cursor-pointer
            mb-3
            hover:text-black
            transition
          "
        >
          ←
        </button>

        {/* Meta */}
        <div className="flex items-center gap-1 mb-1">
          <svg
            width="20"
            height="13"
            viewBox="0 0 20 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 6.5C1 3.7 2.5 1.5 4.7 1.5C7.1 1.5 8.8 4.1 10 6.5C11.2 8.9 12.9 11.5 15.3 11.5C17.5 11.5 19 9.3 19 6.5C19 3.7 17.5 1.5 15.3 1.5C12.9 1.5 11.2 4.1 10 6.5C8.8 8.9 7.1 11.5 4.7 11.5C2.5 11.5 1 9.3 1 6.5Z"
              stroke="#0866ff"
              strokeWidth="1.8"
            />
          </svg>

          <span className="text-[15px] font-medium">
            Meta
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-[24px] font-bold leading-tight">
          Get started on Facebook
        </h1>

        <p className="text-[15px] leading-[20px] mt-1 text-gray-800">
          Create an account to connect with friends, family and communities of people
          <br className="hidden sm:block" />
          who share your interests.
        </p>

        {/* Name */}
        <label className="block text-[15px] font-bold mt-4 mb-2">
          Name
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">

          <input
            type="text"
            placeholder="First name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
              h-[53px]
              w-full
              rounded-[14px]
              border
              border-gray-300
              px-4
              text-[15px]
              outline-none
              focus:border-[#0866ff]
              focus:ring-1
              focus:ring-[#0866ff]
            "
          />

          <input
            type="text"
            placeholder="Surname"
            className="
              h-[53px]
              w-full
              rounded-[14px]
              border
              border-gray-300
              px-4
              text-[15px]
              outline-none
              focus:border-[#0866ff]
              focus:ring-1
              focus:ring-[#0866ff]
            "
          />

        </div>

        {/* Date of birth */}
        <div className="flex items-center gap-1 mt-5 mb-2">

          <label className="text-[15px] font-bold">
            Date of birth
          </label>

          <div
            className="
              w-[18px]
              h-[18px]
              rounded-full
              border
              border-gray-600
              flex
              items-center
              justify-center
              text-[12px]
              font-bold
            "
          >
            ?
          </div>

        </div>

        <div className="grid grid-cols-3 gap-3">

          <select
            className="
              h-[53px]
              w-full
              rounded-[14px]
              border
              border-gray-300
              px-3
              text-[15px]
              text-gray-600
              bg-white
              outline-none
              focus:border-[#0866ff]
            "
            defaultValue=""
          >
            <option value="" disabled>
              Day
            </option>

            {Array.from({ length: 31 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>


          <select
            className="
              h-[53px]
              w-full
              rounded-[14px]
              border
              border-gray-300
              px-3
              text-[15px]
              text-gray-600
              bg-white
              outline-none
              focus:border-[#0866ff]
            "
            defaultValue=""
          >
            <option value="" disabled>
              Month
            </option>

            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((month, index) => (
              <option key={index} value={index + 1}>
                {month}
              </option>
            ))}
          </select>


          <select
            className="
              h-[53px]
              w-full
              rounded-[14px]
              border
              border-gray-300
              px-3
              text-[15px]
              text-gray-600
              bg-white
              outline-none
              focus:border-[#0866ff]
            "
            defaultValue=""
          >
            <option value="" disabled>
              Year
            </option>

            {Array.from(
              { length: 100 },
              (_, i) => new Date().getFullYear() - i
            ).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

        </div>


        {/* Gender */}
        <div className="flex items-center gap-1 mt-5 mb-2">

          <label className="text-[15px] font-bold">
            Gender
          </label>

          <div
            className="
              w-[18px]
              h-[18px]
              rounded-full
              border
              border-gray-600
              flex
              items-center
              justify-center
              text-[12px]
              font-bold
            "
          >
            ?
          </div>

        </div>

        <select
          className="
            h-[53px]
            w-full
            rounded-[14px]
            border
            border-gray-300
            px-4
            text-[15px]
            text-gray-600
            bg-white
            outline-none
            focus:border-[#0866ff]
          "
          defaultValue=""
        >
          <option value="" disabled>
            Select your gender
          </option>

          <option value="female">
            Female
          </option>

          <option value="male">
            Male
          </option>

          <option value="custom">
            Custom
          </option>
        </select>


        {/* Mobile / Email */}
        <label className="block text-[15px] font-bold mt-5 mb-2">
          Email address
        </label>

        <input
          type="text"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
            h-[53px]
            w-full
            rounded-[14px]
            border
            border-gray-300
            px-4
            text-[15px]
            outline-none
            focus:border-[#0866ff]
            focus:ring-1
            focus:ring-[#0866ff]
          "
        />

        <p className="text-[14px] leading-[18px] mt-2">
          You may receive notifications from us.{" "}
          <span className="text-[#0866ff] font-semibold cursor-pointer">
            Learn why we ask for your contact information
          </span>
        </p>


        {/* Password */}
        <label className="block text-[15px] font-bold mt-4 mb-2">
          Password
        </label>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="
            h-[53px]
            w-full
            rounded-[14px]
            border
            border-gray-300
            px-4
            text-[15px]
            outline-none
            focus:border-[#0866ff]
            focus:ring-1
            focus:ring-[#0866ff]
          "
        />


        {/* Information */}
        <p className="text-[14px] leading-[18px] mt-6">
          People who use our service may have uploaded their contact information to
          Facebook.{" "}
          <span className="text-[#0866ff] font-semibold">
            Learn more.
          </span>
        </p>

        <p className="text-[14px] leading-[18px] mt-3">
          By tapping Submit, you agree to create an account and to Facebook's{" "}
          <span className="text-[#0866ff] font-semibold">
            Terms
          </span>
          ,{" "}
          <span className="text-[#0866ff] font-semibold">
            Privacy Policy
          </span>{" "}
          and{" "}
          <span className="text-[#0866ff] font-semibold">
            Cookies Policy.
          </span>
        </p>

        <p className="text-[14px] leading-[18px] mt-3">
          The{" "}
          <span className="text-[#0866ff] font-semibold">
            Privacy Policy
          </span>{" "}
          describes the ways we can use the information we collect when you create
          an account. For example, we use this information to provide, personalise
          and improve our products, including ads.
        </p>


        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="
            w-full
            h-[46px]
            rounded-full
            bg-[#0866ff]
            text-white
            cursor-pointer
            font-semibold
            text-[14px]
            mt-5
            hover:bg-[#0759d8]
            transition
            active:scale-[0.99]
          "
        >
          Submit
        </button>


        {/* Already have account */}
        <button
          onClick={() => navigate("/")}
          className="
            w-full
            h-[46px]
            rounded-full
            bg-[#f0f2f5]
            text-black
            font-medium
            cursor-pointer
            text-[14px]
            mt-2
            hover:bg-gray-200
            transition
          "
        >
          I already have an account
        </button>

      </div>

    </div>
  );
}

export default Signup;