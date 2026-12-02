export function saveToken(access_token:string) {
  localStorage.setItem("access_token",access_token)
}


export function getToken() {
  return localStorage.getItem("access_token");
}


export function removeToken() {
  localStorage.removeItem("access_token");
}