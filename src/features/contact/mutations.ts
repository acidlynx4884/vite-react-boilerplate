import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { apiClient } from "@/api/client";
import type { ContactFormData } from "./schema";

interface ContactResponse {
	success: boolean;
}

export const useContactMutation = (): UseMutationResult<
	ContactResponse,
	Error,
	ContactFormData
> =>
	useMutation({
		mutationFn: async (data: ContactFormData): Promise<ContactResponse> => {
			const response = await apiClient.post<ContactResponse>("/contact", data);
			return response.data;
		},
		onSuccess: (): void => {
			toast.success("Message sent successfully!");
		},
		onError: (error): void => {
			toast.error(error.message ?? "Something went wrong.");
		},
	});
