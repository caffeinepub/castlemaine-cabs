import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      pickupLocation,
      dropoffLocation,
      datetime,
      passengerName,
      phoneNumber,
    }: {
      pickupLocation: string;
      dropoffLocation: string;
      datetime: string;
      passengerName: string;
      phoneNumber: string;
    }) => {
      if (!actor) throw new Error("No actor available");
      await actor.submitBooking(
        pickupLocation,
        dropoffLocation,
        datetime,
        passengerName,
        phoneNumber,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}
