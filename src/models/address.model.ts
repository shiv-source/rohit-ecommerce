

//TODO: Need to remove it and create an address schema. One user may have multiple delivery address. And mark atleast one as default address like amazon.com
export interface Address {
    city?: string
    state?: string
    country?: string
    street?: string
    house_no?: string
}
