# 79-go-branch-arms — a Go handler's ways on local state (React + net/http)

A written fixture for veoagents (#468): its answers are in `expected.yaml`, written from the code.
The Go counterpart of 65-ts-branch-arms. `backend/main.go`'s `signin` takes one of several ways:

| Way | Steps |
| --- | --- |
| lookup failed (`if err != nil`, returns early) | reportFailure |
| known user (`if user != ""`) | POST https://identity.example.com/sessions |
| else | createUser |
| plan is "pro" (`switch`) | grantPro |
| default | grantFree |
| every way that gets that far | findUser (before), portalLogin (after) |
