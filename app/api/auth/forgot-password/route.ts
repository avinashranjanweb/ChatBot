import forgotPassController from "../../controller/auth/ForgotPassController";


export async function POST(req: Request) {
    return forgotPassController(req);
}