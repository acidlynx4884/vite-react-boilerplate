import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { cn } from "@/common/utils";
import type { ComponentReturn } from "@/common/types";
import { contactSchema, type ContactFormData } from "./schema";
import { useContactMutation } from "./mutations";

export const ContactForm = (): ComponentReturn => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

	const { mutate, isPending, isSuccess } = useContactMutation();

	useEffect((): void => {
		if (isSuccess) reset();
	}, [isSuccess, reset]);

	const onSubmit = (data: ContactFormData): void => {
		mutate(data);
	};

	return (
		<form className="flex flex-col gap-4 w-full max-w-md" onSubmit={handleSubmit(onSubmit)}>
			<div className="flex flex-col gap-1">
				<label className="text-sm font-medium" htmlFor="name">
					Name
				</label>
				<input
					{...register("name")}
					className={cn("border rounded px-3 py-2 w-full", errors.name && "border-red-500")}
					id="name"
					placeholder="Your name"
					type="text"
				/>
				{errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
			</div>

			<div className="flex flex-col gap-1">
				<label className="text-sm font-medium" htmlFor="email">
					Email
				</label>
				<input
					{...register("email")}
					className={cn("border rounded px-3 py-2 w-full", errors.email && "border-red-500")}
					id="email"
					placeholder="your@email.com"
					type="email"
				/>
				{errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
			</div>

			<div className="flex flex-col gap-1">
				<label className="text-sm font-medium" htmlFor="message">
					Message
				</label>
				<textarea
					{...register("message")}
					className={cn("border rounded px-3 py-2 w-full resize-none", errors.message && "border-red-500")}
					id="message"
					placeholder="Your message..."
					rows={4}
				/>
				{errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
			</div>

			<button
				className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded disabled:opacity-50"
				disabled={isPending}
				type="submit"
			>
				{isPending ? "Sending..." : "Send message"}
			</button>
		</form>
	);
};
