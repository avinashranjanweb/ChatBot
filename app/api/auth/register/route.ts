import { registerController } from "../../controller/auth/registerController";


export async function POST(req: Request) {
    return registerController(req);
}
