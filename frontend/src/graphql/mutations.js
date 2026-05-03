import { gql } from "@apollo/client/core";

export const SEND_OTP = gql`
  mutation SendOTP(
    $name: String!
    $email: String!
    $password: String!
    $gender: String!
    $dob: String
    $phoneNumber: String
  ) {
    sendOTP(
      user: {
        name: $name
        email: $email
        password: $password
        gender: $gender
        dob: $dob
        phoneNumber: $phoneNumber
      }
    ) {
      statusCode
      message
      user {
        id
        name
        email
      }
    }
  }
`;

export const VERIFY_OTP = gql`
  mutation VerifyOTP($otp: Float!, $email: String!) {
    verifyOTP(otp: $otp, email: $email) {
      statusCode
      message
      user {
        id
        name
        email
        dob
        phoneNumber
        gender
        createdAt
      }
    }
  }
`;

export const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    loginUser(email: $email, password: $password) {
      statusCode
      message
      user {
        id
        name
        email
        dob
        phoneNumber
        gender
        createdAt
      }
    }
  }
`;

export const LOGOUT_USER = gql`
  mutation LogoutUser {
    logoutUser {
      statusCode
      message
    }
  }
`;
