class CleanupJob < ApplicationJob
  def perform
    Customer.where(updated_at: ...1.year.ago).update_all(sign_up_ip: nil)
  end
end
