"use client";

import { Form } from "@/components/ui/form";
import { ProfileFormValues, profileFormSchema } from "@/lib/validations/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ProfileAvatar } from "./ProfileAvatar";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { ProfessionalInfoForm } from "./ProfessionalInfoForm";
import { toast } from "sonner";

interface ProfileFormProps {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
  isEmailVerified?: boolean;
}

export function ProfileForm({ user, isEmailVerified = false }: ProfileFormProps) {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      nome: user?.name || "",
      email: user?.email || "",
      cpf: "",
      crp: "",
      telefone: "",
    },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    try {
      // TODO: Implement API call to save profile data
      console.log("Profile data:", values);
      toast.success("Perfil atualizado com sucesso!");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Erro ao atualizar o perfil. Tente novamente.");
    }
  };

  const handleUploadPhoto = () => {
    // TODO: Implement photo upload functionality
    toast.info("Funcionalidade de upload em desenvolvimento");
  };

  const handleResetPhoto = () => {
    // TODO: Implement photo reset functionality
    toast.info("Funcionalidade de reset em desenvolvimento");
  };

  const handleCancel = () => {
    form.reset();
    toast.info("Alterações canceladas");
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="space-y-6">
      <ProfileAvatar
        userImage={user?.image}
        userName={user?.name}
        onUploadPhoto={handleUploadPhoto}
        onResetPhoto={handleResetPhoto}
      />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <PersonalInfoForm 
            control={form.control} 
            isEmailVerified={isEmailVerified}
          />

          <ProfessionalInfoForm
            control={form.control}
            onCancel={handleCancel}
            isSubmitting={isSubmitting}
          />
        </form>
      </Form>
    </div>
  );
}