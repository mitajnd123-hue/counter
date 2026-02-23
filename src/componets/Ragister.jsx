import React, { useState } from "react";

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Registered: ${username}, ${email}`);
    }

    return (
        <div className="page">
            <div className="content-box">
                <form onSubmit={handleSubmit} style={styles.form}>
                    <h2 className="page-title">Register</h2>
                    <input 
                        type="text" 
                        placeholder="Username" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)}
                        style={styles.input}
                    />
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        style={styles.input}
                    />
                    <button type="submit" className="counter-btn increment" style={styles.button}>
                        Register
                    </button>
                </form>
            </div>
        </div>
    )
}

const styles = {
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        maxWidth: '400px',
        margin: '0 auto'
    },
    input: {
        padding: '1rem',
        fontSize: '1rem',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        outline: 'none',
        transition: 'border 0.3s ease'
    },
    button: {
        marginTop: '1rem',
        width: '100%'
    }
};

export default Register;