
output "application_url" {
  description = "Public application URL"
  value       = "http://${aws_lb.main.dns_name}"
}

output "alb_dns_name" {
  value = aws_lb.main.dns_name
}

output "vpc_id" {
  value = aws_vpc.main.id
}

output "blue_asg_name" {
  value = aws_autoscaling_group.blue.name
}

output "blue_target_group_arn" {
  value = aws_lb_target_group.blue.arn
}
