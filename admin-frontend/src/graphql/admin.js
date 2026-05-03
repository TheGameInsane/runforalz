import { gql } from "@apollo/client"

export const ADMIN_LOGIN = gql`
  mutation AdminLogin($email: String!, $password: String!) {
    adminLogin(email: $email, password: $password) {
      success
      message
    }
  }
`

export const ADMIN_LOGOUT = gql`
  mutation AdminLogout {
    adminLogout {
      success
      message
    }
  }
`

export const ADMIN_DASHBOARD = gql`
  query AdminDashboard {
    adminDashboard {
      totalUsers
      pendingVerifications
      message
    }
  }
`
