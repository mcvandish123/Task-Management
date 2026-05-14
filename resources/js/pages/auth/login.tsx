import { Form, Head } from '@inertiajs/react';
import AuthLoadingScreen from '@/components/auth-loading-screen';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: Props) {
    return (
        <>
            <Head title="Log in" />

            <div className="space-y-6 text-white">

                <Form
                    {...store.form()}
                    resetOnSuccess={['password']}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            {processing && (
                                <AuthLoadingScreen
                                    title="Signing you in"
                                    description="Please wait while we open your workspace."
                                />
                            )}

                            <div className="grid gap-6">
                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="email"
                                        className="text-sm font-medium text-white"
                                    >
                                        Email address
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="email@example.com"
                                        className="border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f97316] focus-visible:ring-[#f97316]/20"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-2">
                                    <div className="flex items-center">
                                        <Label
                                            htmlFor="password"
                                            className="text-sm font-medium text-white"
                                        >
                                            Password
                                        </Label>
                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="ml-auto text-sm font-medium text-[#f97316] hover:text-white"
                                                tabIndex={5}
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )}
                                    </div>
                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="Password"
                                        className="border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f97316] focus-visible:ring-[#f97316]/20"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div className="flex items-center space-x-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        className="border-white/20 data-[state=checked]:border-[#f97316] data-[state=checked]:bg-[#f97316] data-[state=checked]:text-white focus-visible:ring-[#f97316]/20"
                                    />
                                    <Label
                                        htmlFor="remember"
                                        className="text-sm font-medium text-white"
                                    >
                                        Remember me
                                    </Label>
                                </div>

                                <Button
                                    type="submit"
                                    className="mt-4 h-11 w-full rounded-xl bg-black text-white shadow-none transition-colors hover:bg-[#f97316]"
                                    tabIndex={4}
                                    disabled={processing}
                                    data-test="login-button"
                                >
                                    {processing && <Spinner />}
                                    Log in
                                </Button>
                            </div>

                            {canRegister && (
                                <div className="text-center text-sm text-white/70">
                                    Don't have an account?{' '}
                                    <TextLink
                                        href={register()}
                                        tabIndex={5}
                                        className="font-medium text-[#f97316] hover:text-white"
                                    >
                                        Sign up
                                    </TextLink>
                                </div>
                            )}

                            {status && (
                                <div className="rounded-2xl border border-[#f97316]/20 bg-white/5 px-4 py-3 text-center text-sm font-medium text-[#fdba74]">
                                    {status}
                                </div>
                            )}
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your email and password below to log in',
};
