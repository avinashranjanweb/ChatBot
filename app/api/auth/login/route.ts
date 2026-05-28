import loginController from "../../controller/auth/loginController";


export async function POST(req: Request) {
    return loginController(req);
}