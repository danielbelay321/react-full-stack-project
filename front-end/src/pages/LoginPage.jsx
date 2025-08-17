import { useState } from "react";
import {Link, Navigate} from "react-router-dom";

// https://firebase.google.com/docs/auth/web/firebaseui

import {getAuth, signInWithEmailAndPassword} from "firebase/auth";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
    };

    return (
        <h1>This is Login Page</h1>
    );
}