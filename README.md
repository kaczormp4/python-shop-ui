# Shop Console

React 19 + TypeScript + Vite + TanStack Query frontend do Python Shop FastAPI + AWS Lambda.

## Uruchomienie (macOS)

```bash
cp .env.example .env
npm install
npm run dev
```

Aplikacja: http://localhost:5173. Build: `npm run build`.

## Konfiguracja

`VITE_API_URL` wskazuje na bazowy URL AWS Lambda **bez końcowego ukośnika i bez `/public`**.

```env
VITE_API_URL=https://4e7nvmauyvh4ynmuga4dnkv7si0omyhh.lambda-url.eu-north-1.on.aws
```

Zmienne Vite są publiczne w bundlu frontendowym: **nigdy nie umieszczaj tam sekretów**.

## Backend endpoints (na podstawie przesłanych routerów)

- `POST /public/login` -> `{ access_token, token_type }`
- `POST /public/register` -> 201
- `GET/POST/PUT/DELETE /products`
- `GET/POST/PUT/DELETE /orders`
- `GET/POST/DELETE /users`
- `GET/POST/DELETE /roles`
- `GET/POST/DELETE /users/{user_id}/roles[/{role_id}]`

Dokładny schemat `OrderCreate`, `OrderUpdate`, `RoleCreate` i `UserResponse` nie został dostarczony (tylko routery). Frontend używa pól wskazanych w kodzie tras, ale przed wdrożeniem warto zweryfikować schematy w `/openapi.json`.

## Ważne backendowe kwestie do poprawy

1. `shop_api/routes/public.py`: **usuń `breakpoint()` z `login_user`**; na Lambda może zablokować lub przerwać logowanie.
2. `public.py`: `roles_service: RolesService = Depends(get_user_roles_service)` używa serwisu `UserRolesService`; zmień typ zgodnie z rzeczywistym obiektem.
3. `users.py`: endpoint `POST /users` tworzy `User(name, surname, email)` bez `password`, pomimo `UserCreate` — sprawdź wymogi domeny.
4. Zarejestrowany użytkownik nie otrzymuje automatycznie roli w przedstawionym kodzie; do `GET /products` wymagane są JWT i `products.read`.
5. Skonfiguruj CORS dla `http://localhost:5173` i adresu produkcyjnego; dla Lambda Function URL i FastAPI zadbaj, żeby odpowiedzi CORS były poprawne i niesprzeczne.
6. Token jest przechowywany w `sessionStorage` (minimalna implementacja SPA). Dla wdrożenia produkcyjnego preferowany model BFF i HttpOnly Secure SameSite cookie + właściwa ochrona CSRF i CSP.
7. Status order i category product są przedstawione na podstawie znanych wartości z projektu. Sprawdź wartości enum z domeny.
8. Bezpieczeństwo: RBAC egzekwuje backend; frontend nie traktuje ukrywania kontrolek jako ochrony.
9. API umożliwia tworzenie order przez `total_price`, `delivery_date`, `status`; przesłany router nie implementuje koszyka i pozycji zamówienia. Interfejs celowo ich nie symuluje.

## Struktura

```
src/
  api/          typed API client + session auth
  components/   layout + reusable UI
  lib/          formatting utilities
  pages/        dashboard, products, orders, users, roles, auth
  main.tsx      routes + React Query
  styles.css    responsive design system
```
