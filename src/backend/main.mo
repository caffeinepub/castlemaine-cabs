import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Booking = {
    pickupLocation : Text;
    dropoffLocation : Text;
    datetime : Text;
    passengerName : Text;
    phoneNumber : Text;
    submissionTime : Time.Time;
  };

  let bookings = Map.empty<Principal, Booking>();

  public shared ({ caller }) func submitBooking(
    pickupLocation : Text,
    dropoffLocation : Text,
    datetime : Text,
    passengerName : Text,
    phoneNumber : Text,
  ) : async () {
    if (bookings.containsKey(caller)) { Runtime.trap("Booking already submitted by this caller") };
    let booking : Booking = {
      pickupLocation;
      dropoffLocation;
      datetime;
      passengerName;
      phoneNumber;
      submissionTime = Time.now();
    };
    bookings.add(caller, booking);
  };

  public query ({ caller }) func getAllBookings() : async [Booking] {
    bookings.values().toArray();
  };
};
