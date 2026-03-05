import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Booking {
    dropoffLocation: string;
    passengerName: string;
    submissionTime: Time;
    phoneNumber: string;
    datetime: string;
    pickupLocation: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllBookings(): Promise<Array<Booking>>;
    submitBooking(pickupLocation: string, dropoffLocation: string, datetime: string, passengerName: string, phoneNumber: string): Promise<void>;
}
