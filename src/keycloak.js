import Keycloak from "keycloak-js";

// Thay thế các giá trị này = thông tin của bạn
const keycloak = new Keycloak({
    url: 'http://localhost:8080', // URL đến Keycloak server
    realm: 'demo', // Tên realm
    clientId: 'demo_client' // Tên client ID
});

export default keycloak;