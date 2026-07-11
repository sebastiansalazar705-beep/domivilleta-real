# Modelo de base de datos real

Todos los IDs deben ser UUID. Todos los montos deben guardarse en centavos COP.

## users

- id uuid pk
- email text unique
- phone text unique nullable
- password_hash text nullable
- role enum: customer, merchant_staff, courier, admin
- status enum: active, suspended, pending_verification
- created_at timestamp
- updated_at timestamp

## customer_profiles

- id uuid pk
- user_id uuid fk users.id
- full_name text
- default_address_id uuid nullable
- rating_average numeric

## merchant_profiles

- id uuid pk
- user_id uuid fk users.id
- full_name text
- document_type text
- document_number text

## courier_profiles

- id uuid pk
- user_id uuid fk users.id
- full_name text
- vehicle_type enum: motorcycle, bicycle, car, walking
- document_status enum: pending, approved, rejected
- availability enum: offline, available, busy
- current_lat numeric nullable
- current_lng numeric nullable
- rating_average numeric

## merchants

- id uuid pk
- city_id uuid fk cities.id
- owner_user_id uuid fk users.id
- name text
- slug text unique
- category text
- address text
- lat numeric nullable
- lng numeric nullable
- status enum: pending, approved, rejected, suspended
- is_open boolean
- rating_average numeric
- created_at timestamp

## merchant_staff

- id uuid pk
- merchant_id uuid fk merchants.id
- user_id uuid fk users.id
- role enum: owner, manager, operator
- status enum: active, inactive

## product_categories

- id uuid pk
- merchant_id uuid fk merchants.id
- name text
- sort_order integer
- is_active boolean

## products

- id uuid pk
- merchant_id uuid fk merchants.id
- category_id uuid fk product_categories.id
- name text
- description text
- price_cents integer
- image_url text nullable
- is_available boolean
- created_at timestamp
- updated_at timestamp

## addresses

- id uuid pk
- user_id uuid fk users.id
- city_id uuid fk cities.id
- label text
- address_line text
- neighborhood text nullable
- lat numeric nullable
- lng numeric nullable
- instructions text nullable

## orders

- id uuid pk
- public_code text unique
- customer_user_id uuid fk users.id
- merchant_id uuid fk merchants.id
- delivery_address_id uuid fk addresses.id
- status enum: pending_merchant, accepted_by_merchant, searching_courier, courier_assigned, courier_at_merchant, picked_up, on_the_way, delivered, cancelled
- subtotal_cents integer
- delivery_fee_cents integer
- platform_fee_cents integer
- total_cents integer
- payment_status enum: unpaid, paid, refunded, failed
- notes text nullable
- created_at timestamp
- updated_at timestamp

## order_items

- id uuid pk
- order_id uuid fk orders.id
- product_id uuid fk products.id
- product_name_snapshot text
- quantity integer
- unit_price_cents integer
- total_cents integer

## deliveries

- id uuid pk
- order_id uuid fk orders.id
- courier_user_id uuid fk users.id
- status enum: assigned, going_to_merchant, at_merchant, picked_up, going_to_customer, delivered, failed
- pickup_lat numeric nullable
- pickup_lng numeric nullable
- dropoff_lat numeric nullable
- dropoff_lng numeric nullable
- accepted_at timestamp nullable
- delivered_at timestamp nullable

## delivery_requests

- id uuid pk
- order_id uuid fk orders.id
- courier_user_id uuid fk users.id
- status enum: pending, accepted, rejected, expired
- expires_at timestamp
- created_at timestamp

## order_status_events

- id uuid pk
- order_id uuid fk orders.id
- actor_user_id uuid nullable fk users.id
- status text
- message text
- created_at timestamp

## ratings

- id uuid pk
- order_id uuid fk orders.id
- rater_user_id uuid fk users.id
- rated_user_id uuid nullable fk users.id
- merchant_id uuid nullable fk merchants.id
- score integer
- comment text nullable
- created_at timestamp

## pricing_rules

- id uuid pk
- city_id uuid fk cities.id
- base_fee_cents integer
- per_km_cents integer
- platform_commission_bps integer
- minimum_order_cents integer
- is_active boolean

## cities

- id uuid pk
- name text
- department text
- country text
- status enum: active, inactive

## zones

- id uuid pk
- city_id uuid fk cities.id
- name text
- polygon_json jsonb nullable
- is_active boolean

## documents

- id uuid pk
- user_id uuid fk users.id
- document_type enum: identity, driver_license, vehicle_card, business_registration, tax_document
- file_url text
- status enum: pending, approved, rejected
- reviewed_by uuid nullable fk users.id
- reviewed_at timestamp nullable
- created_at timestamp

## service_providers

- id uuid pk
- user_id uuid fk users.id
- role enum: cargo_provider, driver, service_provider
- vehicle_type text
- can_deliver_food boolean
- can_carry_packages boolean
- can_do_errands boolean
- can_transport_passengers boolean
- availability enum: offline, available, busy
- current_lat numeric nullable
- current_lng numeric nullable
- rating_average numeric
- total_services integer
- created_at timestamp
- updated_at timestamp

## service_requests

- id uuid pk
- public_code text unique
- service_type enum: food_delivery, store_delivery, pharmacy_delivery, market_delivery, package_delivery, moto_cargo, errand, passenger_transport
- customer_user_id uuid fk users.id
- provider_id uuid nullable fk service_providers.id
- status enum: created, searching_provider, provider_assigned, provider_on_the_way_to_pickup, provider_at_pickup, picked_up_or_started, on_the_way_to_destination, completed, cancelled, rejected
- origin_address_id uuid nullable fk addresses.id
- destination_address_id uuid nullable fk addresses.id
- origin_snapshot jsonb
- destination_snapshot jsonb
- distance_km numeric
- estimated_minutes integer
- estimated_price_cents integer
- payment_method enum: cash, online
- notes text nullable
- cargo_details jsonb nullable
- passenger_details jsonb nullable
- errand_details jsonb nullable
- created_at timestamp
- updated_at timestamp

## service_request_events

- id uuid pk
- service_request_id uuid fk service_requests.id
- actor_user_id uuid nullable fk users.id
- status text
- message text
- created_at timestamp

## service_pricing_rules

- id uuid pk
- city_id uuid fk cities.id
- service_type text
- base_fee_cents integer
- per_km_cents integer
- modifiers_json jsonb nullable
- is_active boolean
