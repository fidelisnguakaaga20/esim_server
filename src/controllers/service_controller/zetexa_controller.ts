import type { Request, Response } from 'express';
import { ZetexaService } from '../../services/zetexa_service';

const zetexaService = new ZetexaService();

export class ZetexaController {
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res
          .status(400)
          .json({ message: 'Email and password are required' });
      }

      const token = await zetexaService.createToken({ email, password });
      return res.json({ success: true, token });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Login failed' });
    }
  }

  static async getCountries(_req: Request, res: Response) {
    try {
      console.log('joshua ejike');

      const countries = await zetexaService.getCountries();
      return res.json({ success: true, data: countries });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Failed to fetch countries' });
    }
  }
}
