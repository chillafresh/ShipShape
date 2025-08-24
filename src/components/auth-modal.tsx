"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { FormEvent } from "react";
import { useI18n } from "@/context/i18n-context";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
    const { t } = useI18n();
    
    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        // Simulate a successful authentication
        console.log("Admin authenticated to disable lockdown.");
        onSuccess();
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{t('adminAuthentication')}</DialogTitle>
                    <DialogDescription>
                        {t('enterCredentialsToDisable')}
                    </DialogDescription>
                </DialogHeader>
                 <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">{t('email')}</Label>
                      <Input id="admin-email" type="email" placeholder="m@example.com" required defaultValue="admin@shipshape.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">{t('password')}</Label>
                      <Input id="admin-password" type="password" required defaultValue="password" />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button type="button" variant="ghost" onClick={onClose}>{t('cancel')}</Button>
                        <Button type="submit">{t('authenticate')}</Button>
                    </div>
                  </form>
            </DialogContent>
        </Dialog>
    );
}
