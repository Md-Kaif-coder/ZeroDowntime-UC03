#!/bin/bash
set -e
systemctl daemon-reload
systemctl enable zerodowntime
systemctl restart zerodowntime
