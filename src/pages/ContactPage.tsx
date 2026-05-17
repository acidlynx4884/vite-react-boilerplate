import { ContactForm } from "@/features/contact/ContactForm";
import type { ComponentReturn } from "@/common/types";

export const ContactPage = (): ComponentReturn => (
	<div className="flex flex-col items-center justify-center w-screen h-screen gap-6">
		<h1 className="text-3xl font-bold">Contact us</h1>
		<ContactForm />
	</div>
);
