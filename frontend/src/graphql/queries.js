import { gql } from "@apollo/client/core";

export const GET_PROFILE = gql`
  query GetProfile {
    verifyToken {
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
