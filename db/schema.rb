ActiveRecord::Schema[7.1].define(version: 2026_12_10_000000) do
  create_table "customers", force: :cascade do |t|
    t.string "email", null: false
    t.string "phone"
    t.inet "sign_up_ip"
    t.datetime "updated_at", null: false
  end
end
