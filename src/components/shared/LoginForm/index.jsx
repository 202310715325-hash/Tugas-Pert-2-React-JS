const LoginForm = () => {
    const style = {
        form: { display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px", margin: "0 auto" },
        input: { padding: "10px", fontsize: "16px", border: "1px solid #ccc", borderRadius: "4px" },
        button: { padding: "10px", fontsize: "16px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px" }
    };

    return (
        <form style={style.form}>
            <input style={style.input} type="text" placeholder="username" />
            <input style={style.input} type="text" placeholder="email" />
            <input style={style.input} type="password" placeholder="password" />
            <button style={style.button}>Login</button>
        </form>
    )
}

export default LoginForm;