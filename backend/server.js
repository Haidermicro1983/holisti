require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

/* --------------------
CORE MIDDLEWARE
-------------------- */
app.use(cors());
app.use(express.json());

/* --------------------
ENV DEBUG
-------------------- */
console.log("ENV CHECK:");
console.log("PORT:", process.env.PORT);
console.log(
"PAYPAL:",
process.env.PAYPAL_CLIENT_ID ? "OK" : "MISSING"
);
console.log(
"OPENAI:",
process.env.OPENAI_API_KEY ? "OK" : "MISSING"
);

/* --------------------
ROUTES
-------------------- */
const uploadRoutes = require("./routes/upload");
const dashboardRoutes = require("./routes/dashboard");
const paypalRoutes = require("./routes/paypalRoutes");
const aiRoutes = require("./routes/ai");
const checkoutSuccessRoute = require("./routes/checkoutSuccess");

/* --------------------
OPTIONAL ROUTE LOADER
-------------------- */
function validateRoute(name, route) {
const isValid = route && typeof route === "function";

console.log(
`${name}:`,
isValid ? "OK (router)" : "INVALID EXPORT",
typeof route
);

return isValid;
}

/* --------------------
REGISTER ROUTES
-------------------- */
if (validateRoute("uploadRoutes", uploadRoutes)) {
app.use("/api/upload", uploadRoutes);
}

if (validateRoute("dashboardRoutes", dashboardRoutes)) {
app.use("/api/dashboard", dashboardRoutes);
}

if (validateRoute("paypalRoutes", paypalRoutes)) {
app.use("/api/paypal", paypalRoutes);
}

if (validateRoute("aiRoutes", aiRoutes)) {
app.use("/api/ai", aiRoutes);
}

if (
validateRoute(
"checkoutSuccessRoute",
checkoutSuccessRoute
)
) {
app.use(
"/api/checkout-success",
checkoutSuccessRoute
);
}

/* --------------------
HEALTH CHECK
-------------------- */
app.get("/", (req, res) => {
res.json({
success: true,
message: "Holisti backend running",
version: "1.0.0",
});
});

/* --------------------
ERROR HANDLER
-------------------- */
app.use((err, req, res, next) => {
console.error(err);

res.status(500).json({
success: false,
message: "Internal Server Error",
});
});

/* --------------------
START SERVER
-------------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(
`✅ Holisti backend running on http://localhost:${PORT}`
);
});



