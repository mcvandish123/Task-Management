import { Form, Head } from '@inertiajs/react';
import AuthLoadingScreen from '@/components/auth-loading-screen';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    return (
        <>
            <Head title="Register" />
            <div className="space-y-6 text-white">
                <div className="rounded-t-2xl border-b border-black/10 bg-gradient-to-r from-[#f97316] via-[#fb923c] to-black px-6 py-6 text-white md:px-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
                        InfinityHub Access
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                        Create your account
                    </h2>
                    <p className="mt-2 max-w-xs text-sm text-white/80">
                        Register as an employee or admin and get into your task
                        workspace.
                    </p>
                </div>

                <div className="space-y-6 p-6 md:p-8">
                    <Form
                        {...store.form()}
                        resetOnSuccess={['password', 'password_confirmation']}
                        disableWhileProcessing
                        className="flex flex-col gap-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                {processing && (
                                    <AuthLoadingScreen
                                        title="Creating your account"
                                        description="Please wait while we prepare your workspace."
                                    />
                                )}

                                <div className="grid gap-6">
                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="name"
                                            className="text-sm font-medium text-white"
                                        >
                                            Name
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="name"
                                            name="name"
                                            placeholder="Full name"
                                            className="border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f97316] focus-visible:ring-[#f97316]/20"
                                        />
                                        <InputError
                                            message={errors.name}
                                            className="mt-2"
                                        />
                                    </div>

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
                                            required
                                            tabIndex={2}
                                            autoComplete="email"
                                            name="email"
                                            placeholder="email@example.com"
                                            className="border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f97316] focus-visible:ring-[#f97316]/20"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="password"
                                            className="text-sm font-medium text-white"
                                        >
                                            Password
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            required
                                            tabIndex={3}
                                            autoComplete="new-password"
                                            name="password"
                                            placeholder="Password"
                                            className="border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f97316] focus-visible:ring-[#f97316]/20"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="password_confirmation"
                                            className="text-sm font-medium text-white"
                                        >
                                            Confirm password
                                        </Label>
                                        <PasswordInput
                                            id="password_confirmation"
                                            required
                                            tabIndex={4}
                                            autoComplete="new-password"
                                            name="password_confirmation"
                                            placeholder="Confirm password"
                                            className="border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f97316] focus-visible:ring-[#f97316]/20"
                                        />
                                        <InputError
                                            message={errors.password_confirmation}
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label
                                            htmlFor="role"
                                            className="text-sm font-medium text-white"
                                        >
                                            Role
                                        </Label>
                                        <select
                                            id="role"
                                            name="role"
                                            defaultValue="employee"
                                            className="h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white outline-none transition focus-visible:border-[#f97316] focus-visible:ring-0"
                                        >
                                            <option value="employee">
                                                Employee
                                            </option>
                                            <option value="admin">Admin</option>
                                        </select>
                                        <InputError message={errors.role} />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="mt-2 h-11 w-full rounded-xl bg-black text-white shadow-none transition-colors hover:bg-[#f97316]"
                                        tabIndex={5}
                                        data-test="register-user-button"
                                    >
                                        {processing && <Spinner />}
                                        Create account
                                    </Button>
                                </div>

                                <div className="text-center text-sm text-muted-foreground">
                                    Already have an account?{' '}
                                    <TextLink
                                        href={login()}
                                        tabIndex={6}
                                        className="font-medium text-[#f97316] hover:text-white"
                                    >
                                        Log in
                                    </TextLink>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Create an account',
    description: 'Enter your details below to create your account',
};
