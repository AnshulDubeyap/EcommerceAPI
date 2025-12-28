import { sendTestEmail } from "./helpers/helper.testEmail";

sendTestEmail()
    .then(() => console.log("Test completed"))
    .catch(() => console.log("Test failed"));