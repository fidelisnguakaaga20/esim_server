import type { Request, Response } from 'express';
import { ZetexaService } from '../../services/zetexa_service';
import { configs } from '../../config';
import { getCreds } from '../../utils/get_cred';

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
      const countries = await zetexaService.getCountries();
      return res.json({ success: true, data: countries });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Failed to fetch countries' });
    }
  }

  static async getV2Countries(_req: Request, res: Response) {
    try {
      const creds = getCreds();
      const countries = await zetexaService.getV2Countries(creds);
      return res.json({ success: true, data: countries });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Failed to fetch countries' });
    }
  }

  static async getRegions(_req: Request, res: Response) {
    try {
      const regions = await zetexaService.getRegions();
      return res.json({ success: true, data: regions });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Failed to fetch regions' });
    }
  }

  static async getV2Regions(_req: Request, res: Response) {
    try {
      const creds = getCreds();
      const regions = await zetexaService.getV2Regions(creds);
      return res.json({ success: true, data: regions });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Failed to fetch regions' });
    }
  }

  static async getPackagesCountries(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const creds = getCreds();

      const { country_code, min_price, max_price } = req.query;

      console.log(req.query, 'notidkd');

      if (!country_code || !min_price || !max_price) {
        res.status(400).json({
          error: 'country_code, min_price, and max_price are required',
        });
        return;
      }

      const packages = await zetexaService.getPackagesCountries(
        creds,
        String(country_code),
        Number(min_price),
        Number(max_price)
      );

      res.json(packages);
    } catch (error: any) {
      console.error('Error fetching packages:', error.message);
      res.status(500).json({ error: 'Failed to fetch packages' });
    }
  }

  static async createZetexaOrder(req: Request, res: Response) {
    try {
      const creds = getCreds();
      const order = await zetexaService.createOrder(creds, req.body);
      return res.json({ success: true, data: order });
    } catch (error: any) {
      return res
        .status(500)
        .json({ message: error.message || 'Failed to create Zetexa order' });
    }
  }

  static async getResellerBalance(req: Request, res: Response) {
    try {
      const creds = getCreds();
      const balance = await zetexaService.resellerBalance(creds);
      return res.json({ success: true, data: balance });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message || 'Failed to return Resellers balance',
      });
    }
  }

  static async getTokenInfo(_req: Request, res: Response) {
    const info = await zetexaService.getTokenInfo();
    return res.json({ success: true, data: info });
  }

  static async manualRefresh(_req: Request, res: Response) {
    try {
      const creds = getCreds();

      const token = await zetexaService.refreshToken(creds);
      return res.json({ success: true, token });
    } catch (err: any) {
      return res
        .status(500)
        .json({ message: err.message || 'Manual refresh failed' });
    }
  }

  static async tokenHealth(_req: Request, res: Response) {
    const doc = await zetexaService.getTokenInfo();
    return res.json({
      success: true,
      status: doc?.lastRefreshStatus || 'unknown',
      message: doc?.lastRefreshMessage || 'No info available',
      expiresAt: doc?.expiresAt,
    });
  }
}
