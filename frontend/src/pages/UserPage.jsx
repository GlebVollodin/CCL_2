import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, UserX, Shield, Calendar } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/context/Toast.jsx";
import {softDeleteUser, updateUserProfile} from "@/service/api.js";


/*
TODO: Add useEfect hook where I will be call the getItem('token') from localStorage. Then call ParceTocken function which will be return a payload data.
 */

const MOCK_USER_DATA = {
    name: "John Doe",
    nickname: "Barista_John",
    email: "john.doe@ether.com",
    role: "Admin",
    createdAt: "2026-01-15T10:00:00"
};

export default function UserSettings() {
    // useEffect(() => {
    //     const fetchUserData = async () => {
    //         try {
    //             const response = await ;
    //
    //         } catch (err) {
    //
    //         }
    //     }
    //     fetchUserData();
    // }, [])

    const [formData, setFormData] = useState({
        name: MOCK_USER_DATA.name,
        nick_name: MOCK_USER_DATA.nickname,
        email: MOCK_USER_DATA.email,
    });

    const [isLoading, setIsLoading] = useState(false);
    const { addToast } = useToast();
    const navigate = useNavigate();

    const formattedDate = new Date(MOCK_USER_DATA.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            console.log("Saving user data:", formData);
            const responce = await updateUserProfile(formData)

            addToast("Profile updated successfully!", "success");
        } catch (error) {
            addToast(error.message, "error");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: MOCK_USER_DATA.name,
            nickname: MOCK_USER_DATA.nickname,
            email: MOCK_USER_DATA.email,
        });
        addToast("Changes canceled", "info");
    };

    const handleSoftDelete = async () => {
        try {
            const respomce = await softDeleteUser()
            const token = localStorage.getItem("token");

            if (token) {
                localStorage.removeItem("token");
                navigate("/login");
            }

            addToast("Account deleted", "success");
        } catch (err) {
            addToast(err.message, "error");
        }
    }

    const inputStyle = "text-[16px] bg-transparent placeholder:opacity-70 border-primary border-0 border-b-2 rounded-none shadow-none transition-all focus-visible:border-2 focus-visible:rounded-md focus-visible:ring-0";

    return (
        <>
            <title>Profile page</title>
            <div className="w-full max-w-7xl mx-auto p-4 md:p-8 space-y-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                    <div className="w-full lg:w-2/3 max-w-4xl mx-auto lg:mx-0 space-y-10">
                        <div className="flex flex-col items-start space-y-2">
                            <h1  aria-label="profile-editing" className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                                Settings
                            </h1>
                            <span className="text-muted-foreground italic">
                                Manage your profile details and account preferences.
                            </span>
                        </div>
                        <div className="bg-card border border-border p-6 md:p-8 shadow-sm">
                            <h2 className="text-xl font-semibold text-primary pb-2 mb-6">
                                Edit Profile
                            </h2>

                            <form id="profile-editing" onSubmit={handleSave} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-1.5 w-full">
                                        <Label htmlFor="name" className="text-[16px]">Full Name</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className={inputStyle}
                                        />
                                    </div>

                                    <div className="space-y-1.5 w-full">
                                        <Label htmlFor="nickname" className="text-[16px]">Nickname</Label>
                                        <Input
                                            id="nickname"
                                            name="nickname"
                                            value={formData.nickname}
                                            onChange={handleChange}
                                            placeholder="coffee_lover"
                                            className={inputStyle}
                                        />
                                    </div>

                                    <div className="space-y-1.5 w-full md:col-span-2">
                                        <Label htmlFor="email" className="text-[16px]">Email Address</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john.doe@ether.com"
                                            className={inputStyle}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                                    <Button
                                        type="submit"
                                        variant="default"
                                        className="w-full sm:w-auto min-w-[240px]"
                                        disabled={isLoading}
                                    >
                                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        {isLoading ? "Saving..." : "Save changes"}
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancel}
                                        disabled={isLoading}
                                        className="w-full sm:w-auto min-w-[240px] border-primary text-primary hover:bg-primary/10"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        </div>

                        <div className="bg-card border border-border p-6 md:p-8 shadow-sm">
                            <h2 className="text-xl font-semibold text-primary pb-2 mb-6">
                                Account Details
                            </h2>

                            <div className="flex flex-wrap flex-column md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                                <div className="space-y-4">
                                    <div className="flex flex-col items-start gap-1">
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">User Role</span>
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-foreground border border-border/50">
                                        <Shield className="h-4 w-4 text-primary" />
                                            {MOCK_USER_DATA.role}
                                    </span>
                                    </div>

                                    <div className="flex flex-col items-start gap-1">
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Member Since</span>
                                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                            {formattedDate}
                                    </span>
                                    </div>
                                </div>

                                <div className="w-full md:w-auto bg-destructive/10 p-4 border border-destructive/20 rounded-none flex flex-col items-start md:items-end gap-3">
                                    <span className="text-sm text-destructive font-medium ">Danger Zone</span>
                                    <Button
                                        type="button"
                                        variant="default"
                                        onClick={handleSoftDelete}
                                        className="w-full min-w-[240px] sm:w-auto bg-destructive hover:bg-destructive/90 text-destructive-foreground flex items-center gap-2"
                                    >
                                        <UserX className="h-4 w-4" />
                                        Delete User
                                    </Button>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="hidden lg:block w-full lg:w-1/3">
                        {/* <NewsCard className="mb-10" /> */}
                    </div>

                </div>
            </div>
        </>
    );
}