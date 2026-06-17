export interface DiscoveredDevice extends Device {
    port: string;
}
interface Device {
    pio_env: string;
    arch: string;
    manufacturer: string | undefined;
    vendorId: string | undefined;
    productId: string | undefined;
}
export declare function DiscoverDevices(): Promise<Array<DiscoveredDevice>>;
export {};
