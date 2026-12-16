import { deleteAdminTokens, getAdminTokens, setAdminTokens } from "@/app/admin/actions/admin-tokens.action";
import axios, { AxiosInstance, AxiosError } from "axios";
import { deleteUserToken, getUserToken, setUserToken } from "@/app/account/actions/user-token.action";

export default class HttpInterceptor {
   private adminAxios: AxiosInstance;
   private userAxios: AxiosInstance;
   private http: AxiosInstance;

   private BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL + "/v1";

   constructor() {
      this.adminAxios = axios.create({ withCredentials: true, baseURL: this.BASE_URL });
      this.userAxios = axios.create({ withCredentials: true, baseURL: this.BASE_URL });
      this.http = axios.create({ withCredentials: true, baseURL: this.BASE_URL });
      this.adminInterceptors();
      this.userInterceptors();
   }
   /*
     ------------------------------------------------------
     ----------------[admin methods]------------------------
     ------------------------------------------------------
   */
   private getAdminToken = async () => {
      const tokens = await getAdminTokens();
      return tokens;
   };

   private adminRefreshToken = async () => {
      try {
         const { data } = await this.axios.post("/admin/refresh-token");
         await setAdminTokens({ accessToken: data.authToken });
         return data;
      } catch (error) {
         deleteAdminTokens();
         return error;
      }
   };

   private adminInterceptors = () => {
      this.adminAxios.interceptors.request.use(async (config) => {
         const token = await this.getAdminToken();
         if (token) {
            (config as any).headers = {
               ...config.headers,
               Authorization: `Bearer ${token.accessToken}`,
            };
         }
         return config;
      });

      this.adminAxios.interceptors.response.use(
         (response) => response,
         async (error: AxiosError) => {
            const status = error.response?.status;
            const originalRequest = error.config as any;
            if ((status === 401 || status === 403) && !originalRequest._retry) {
               originalRequest._retry = true;
               const token = await getAdminTokens();
               if (!token?.accessToken) return;
               await this.adminRefreshToken();
            }
            return Promise.reject(error);
         }
      );
   };
   /*
     ------------------------------------------------------
     ----------------[user methods]------------------------
     ------------------------------------------------------
   */

   private getUserToken = async () => {
      const tokens = await getUserToken();
      return tokens;
   };

   private userRefreshToken = async () => {
      try {
         const { data } = await this.axios.post("/customer/refresh-token");
         await setUserToken({ accessUserToken: data.authToken });
         return data;
      } catch (error) {
         deleteUserToken();
         return error;
      }
   };

   private userInterceptors = () => {
      this.userAxios.interceptors.request.use(async (config) => {
         const token = await this.getUserToken();
         if (token) {
            (config as any).headers = {
               ...config.headers,
               Authorization: `Bearer ${token.accessUserToken}`,
            };
         }
         return config;
      });

      this.userAxios.interceptors.response.use(
         (response) => response,
         async (error: AxiosError) => {
            const status = error.response?.status;
            const originalRequest = error.config as any;
            if ((status === 401 || status === 403) && !originalRequest._retry) {
               originalRequest._retry = true;
               const token = await getUserToken();
               if (!token?.accessUserToken) return;
               await this.userRefreshToken();
            }
            return Promise.reject(error);
         }
      );
   };

   // --- Error Handler
   protected errorMessage = (error: any) => {
      if (axios.isAxiosError(error)) {
         return {
            message: error?.response?.data?.message || "Server error occurred",
         };
      }
      return { message: "Network error occurred" };
   };

   // --- Expose Api Instances
   protected get admin(): AxiosInstance {
      return this.adminAxios;
   }

   protected get user(): AxiosInstance {
      return this.userAxios;
   }
   protected get axios(): AxiosInstance {
      return this.http;
   }

   get URL() {
      return this.BASE_URL;
   }
}
