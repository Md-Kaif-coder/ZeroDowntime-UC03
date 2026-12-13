
variable "aws_region" {
  description = "AWS deployment region"
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "Project resource prefix"
  type        = string
  default     = "zerodowntime-uc03"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.micro"
}
variable "github_connection_arn" {
  type    = string
  default = "arn:aws:codeconnections:ap-south-1:723553991441:connection/916971fb-962a-4147-9ba8-a0a7e5214f80"
}

variable "github_owner" {
  type    = string
  default = "Md-Kaif-coder"
}

variable "github_repo" {
  type    = string
  default = "ZeroDowntime-UC03"
}

variable "github_branch" {
  type    = string
  default = "main"
}