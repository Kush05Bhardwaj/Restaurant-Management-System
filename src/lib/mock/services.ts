import { activity, customers, inventory, orders, reports, reservations, restaurant, staff, tables } from "./data"

const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  async getRestaurant() {
    await wait()
    return restaurant
  },
  async getOrders() {
    await wait()
    return orders
  },
  async getTables() {
    await wait()
    return tables
  },
  async getCustomers() {
    await wait()
    return customers
  },
  async getStaff() {
    await wait()
    return staff
  },
  async getInventory() {
    await wait()
    return inventory
  },
  async getReservations() {
    await wait()
    return reservations
  },
  async getReports() {
    await wait()
    return reports
  },
  async getActivity() {
    await wait()
    return activity
  },
}
