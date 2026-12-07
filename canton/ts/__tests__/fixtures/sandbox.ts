// Recorded on a local Canton 3.7.3 sandbox (dpm sandbox) with the NTT flow service
// (canton/disclosure/service) and the core disclosure service (guardiand canton-disclosure-service)
// in front of it: the setup of __tests__/integration/daml (SdkSetup:sdkSetup), then the integration
// test (__tests__/integration/sandbox.test.ts) with CANTON_NTT_FIXTURE_OUT set. Party ids and
// contract ids are from that sandbox only.
// Regenerate with writeSandboxFixtures.ts; do not edit by hand.
export const SANDBOX = {
  setup: {
    owned: {
      admin:
        "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      instrumentAdmin:
        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      managerAddress:
        "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s5",
      reserveCustodian:
        "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      transceiverAddress:
        "90f2b60885bc61d5c30d727534ffe38a57958145cf278adc571e379993de479c",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
    burning: {
      admin:
        "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      instrumentAdmin:
        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      managerAddress:
        "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
      reserveCustodian:
        "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      transceiverAddress:
        "ce6fc85437783d9a83e4fad63a2e6f012e0b94faa9d8beeeb0fb1a30fa5c3403",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      instrumentAdmin:
        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      managerAddress:
        "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s5",
      reserveCustodian:
        "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      transceiverAddress:
        "f830e4d5c6776e7297c9cc80950a02ffe259f7a69225b57f2f0b2bd32449bf2c",
    },
    nttCustody:
      "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
    user: "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
    other:
      "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
        contractId:
          "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          id: "sdk-owned-s5",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
      {
        managerAddress:
          "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
        contractId:
          "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
        },
        reserveCustodian:
          "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
      {
        managerAddress:
          "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
        contractId:
          "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          id: "sdk-lock-s5",
        },
        reserveCustodian:
          "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        peers: {
          "2": {
            managerAddress:
              "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            transceiverAddress:
              "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
            decimals: 18,
          },
        },
      },
    ],
  },
  burnTransfer: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              transceiverEmitterCid:
                "001836f865a418f19131392f4c607402f5be2bb92b076b9b901ad1fe744bcf3b4eca1212204460583691c503612c9a8f6e9a457b1e742f1da3a73a07dea1aa2de7d578ffda",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "2915321524",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-send-aa56c789588d3c036ea24c64b776ca4be67177809e065fa0d81978b47d288ab1",
      actAs: [
        "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          createdEventBlob:
            "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "001836f865a418f19131392f4c607402f5be2bb92b076b9b901ad1fe744bcf3b4eca1212204460583691c503612c9a8f6e9a457b1e742f1da3a73a07dea1aa2de7d578ffda",
          createdEventBlob:
            "CgMyLjESngUKRQAYNvhlpBjxkTE5L0xgdAL1viu5Kwdrm5Aa0f50S887TsoSEiBEYFg2kcUDYSyaj26aRXsedC8do6c6B96hqi3n1Xj/2hINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAY2U2ZmM4NTQzNzc4M2Q5YTgzZTRmYWQ2M2EyZTZmMDEyZTBiOTRmYWE5ZDhiZWVlYjBmYjFhMzBmYTVjMzQwMwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnl12qnC2IGAEIqCiYKJAgBEiAVlqHFqS0EGxp4WMG7KzvPMQ/S3VbPOms1GbQh5y02+xAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
      ],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          createdEventBlob:
            "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
            admin:
              "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "001836f865a418f19131392f4c607402f5be2bb92b076b9b901ad1fe744bcf3b4eca1212204460583691c503612c9a8f6e9a457b1e742f1da3a73a07dea1aa2de7d578ffda",
          createdEventBlob:
            "CgMyLjESngUKRQAYNvhlpBjxkTE5L0xgdAL1viu5Kwdrm5Aa0f50S887TsoSEiBEYFg2kcUDYSyaj26aRXsedC8do6c6B96hqi3n1Xj/2hINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAY2U2ZmM4NTQzNzc4M2Q5YTgzZTRmYWQ2M2EyZTZmMDEyZTBiOTRmYWE5ZDhiZWVlYjBmYjFhMzBmYTVjMzQwMwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnl12qnC2IGAEIqCiYKJAgBEiAVlqHFqS0EGxp4WMG7KzvPMQ/S3VbPOms1GbQh5y02+xAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            owner:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "ce6fc85437783d9a83e4fad63a2e6f012e0b94faa9d8beeeb0fb1a30fa5c3403",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 475,
              nodeId: 1,
              contractId:
                "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-lock-s5",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "sdk-lock-s5",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:00:58.188162Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI3AUSBH3u3Po=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 478,
              nodeId: 9,
              contractId:
                "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "2.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                    },
                    amount: "2.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:01:05.339507Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI5AUSBH3u3Po=",
      },
    ],
    transaction: {
      updateId:
        "1220171065d2199578f4ce70b3662c4df5967beccfe278ec37a9c2713e48afacab30",
      commandId:
        "ntt-private-send-aa56c789588d3c036ea24c64b776ca4be67177809e065fa0d81978b47d288ab1",
      workflowId: "",
      effectiveAt: "2026-12-07T14:01:11.264246Z",
      events: [
        {
          ExercisedEvent: {
            offset: 482,
            nodeId: 0,
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              transceiverEmitterCid:
                "001836f865a418f19131392f4c607402f5be2bb92b076b9b901ad1fe744bcf3b4eca1212204460583691c503612c9a8f6e9a457b1e742f1da3a73a07dea1aa2de7d578ffda",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000.0000000000",
              nonce: "2915321524",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              owner:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              emitterId: "0",
              sequence: "2",
              nonce: "2915321524",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004f994e5454080000000005f5e1006fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a000000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 482,
            nodeId: 3,
            contractId:
              "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
              },
              inputHoldingCids: [
                "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "00f6374781af724d090f081399f48810ab04a33556dfa71ca069b09e7336593f2bca1212206c0770d833562be8771e5ad364c651dbd1d6ec4c98b7333c463453c322038a2a",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 482,
            nodeId: 5,
            contractId:
              "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 5,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: true,
          },
        },
        {
          CreatedEvent: {
            offset: 482,
            nodeId: 6,
            contractId:
              "00f6374781af724d090f081399f48810ab04a33556dfa71ca069b09e7336593f2bca1212206c0770d833562be8771e5ad364c651dbd1d6ec4c98b7333c463453c322038a2a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
              },
              owner:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:11.264246Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 482,
            nodeId: 7,
            contractId:
              "001836f865a418f19131392f4c607402f5be2bb92b076b9b901ad1fe744bcf3b4eca1212204460583691c503612c9a8f6e9a457b1e742f1da3a73a07dea1aa2de7d578ffda",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "2915321524",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004f994e5454080000000005f5e1006fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a000000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              payer:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                owner:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                emitterId: "0",
                sequence: "2",
                nonce: "2915321524",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004f994e5454080000000005f5e1006fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a000000000000000000000000000000000000000000000000000000000000000aa00020000",
                },
              },
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 482,
            nodeId: 8,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 482,
            nodeId: 9,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 482,
            nodeId: 10,
            contractId:
              "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              owner:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "ce6fc85437783d9a83e4fad63a2e6f012e0b94faa9d8beeeb0fb1a30fa5c3403",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:11.264246Z",
            packageName: "wormhole-core",
            representativePackageId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a",
            acsDelta: false,
          },
        },
      ],
      offset: 482,
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      traceContext: {
        traceparent: "00-e281285f705f4b1c870a8547afa8098d-dfc1674c424aa779-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T14:01:11.276252Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
  },
  lockTransfer: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              transceiverEmitterCid:
                "001e86c053f859eaeecd402885d80afba3b3763293a6fb86917f19a7c2ce6058d2ca12122091b0b09ab9670b204726049c608aeb9b7d88a7575c447b1bc69d6a5f3aefdda7",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              ledgerCid:
                "00de010327794a111e720a38fcc09eb529f70e2349a06ed0f3c7d64ca3af260a23ca1212205a0be69574538c95658e791c483718b4f93f9dfdb837dfed45751abee5ee6559",
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "15000000000",
              nonce: "7",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00caac397e13a32359d6574bf8e7df52b063cc7816005024aa930b7b90ed367876ca121220252987ef4789822a9eee73ffbb32cb7a843606dd7672676ec0c27c708d271e8c",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-send-64b850489aa5793b7dbbe2de3743d1018a57b9ebe35e0ee965405b96efe2f8ff",
      actAs: [
        "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          createdEventBlob:
            "CgMyLjES0wwKRQDc3qEJr3Z909iS7Q4auRmFhlihciKmGZh/5+rfRVqkEMoSEiAONq/UDhdT6uorK9SOr0+TY/Mu2fXvUWWgRn683U9UdBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYwphOl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNQoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA3N2U1YjhmOWFkMWYxODEwMTViZWNjOGUzZjE0NGU2MTQwMjU0ODM5MGExYTIxOGZkNGY3M2FlZTc3MDY4YmYxCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIgKwH/clxQ0ErABgqnO6FGsmWm6mFxGnVa0oTPWa0YBZQQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "001e86c053f859eaeecd402885d80afba3b3763293a6fb86917f19a7c2ce6058d2ca12122091b0b09ab9670b204726049c608aeb9b7d88a7575c447b1bc69d6a5f3aefdda7",
          createdEventBlob:
            "CgMyLjESngUKRQAehsBT+Fnq7s1AKIXYCvujs3Yyk6b7hpF/GafCzmBY0soSEiCRsLCauWcLIEcmBJxgiuubfYinV1xEexvGnWpfOu/dpxINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAZjgzMGU0ZDVjNjc3NmU3Mjk3YzljYzgwOTUwYTAyZmZlMjU5ZjdhNjkyMjViNTdmMmYwYjJiZDMyNDQ5YmYyYwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTl1uoOnC2IGAEIqCiYKJAgBEiDd+Sg2w9CntMdYWLT/GOwpzYrLoqBQyuisyEnZsow1BRAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00de010327794a111e720a38fcc09eb529f70e2349a06ed0f3c7d64ca3af260a23ca1212205a0be69574538c95658e791c483718b4f93f9dfdb837dfed45751abee5ee6559",
          createdEventBlob:
            "CgMyLjESqAUKRQDeAQMneUoRHnIKOPzAnrUp9w4jSaBu0PPH1kyjryYKI8oSEiBaC+aVdFOMlWWOeRxINxi0+T+d/bg33+1FdRq+5e5lWRIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIge1xondo8M4krVn1Wdc2j42D+/9WPBhcvf/t8ppTDp5cQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00caac397e13a32359d6574bf8e7df52b063cc7816005024aa930b7b90ed367876ca121220252987ef4789822a9eee73ffbb32cb7a843606dd7672676ec0c27c708d271e8c",
          createdEventBlob:
            "CgMyLjESvQUKRQDKrDl+E6MjWdZXS/jn31KwY8x4FgBQJKqTC3uQ7TZ4dsoSEiAlKYfvR4mCKp7uc/+7Mst6hDYG3XZyZ27AwnxwjScejBINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE503WmpwtiBgBCKgomCiQIARIg4wtKPe6MIacRd+FD5vMPE+uvQghsGV37eCR+Veod+LoQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
      ],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          createdEventBlob:
            "CgMyLjES0wwKRQDc3qEJr3Z909iS7Q4auRmFhlihciKmGZh/5+rfRVqkEMoSEiAONq/UDhdT6uorK9SOr0+TY/Mu2fXvUWWgRn683U9UdBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYwphOl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNQoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA3N2U1YjhmOWFkMWYxODEwMTViZWNjOGUzZjE0NGU2MTQwMjU0ODM5MGExYTIxOGZkNGY3M2FlZTc3MDY4YmYxCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIgKwH/clxQ0ErABgqnO6FGsmWm6mFxGnVa0oTPWa0YBZQQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-lock-s5",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "77e5b8f9ad1f181015becc8e3f144e61402548390a1a218fd4f73aee77068bf1",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "001e86c053f859eaeecd402885d80afba3b3763293a6fb86917f19a7c2ce6058d2ca12122091b0b09ab9670b204726049c608aeb9b7d88a7575c447b1bc69d6a5f3aefdda7",
          createdEventBlob:
            "CgMyLjESngUKRQAehsBT+Fnq7s1AKIXYCvujs3Yyk6b7hpF/GafCzmBY0soSEiCRsLCauWcLIEcmBJxgiuubfYinV1xEexvGnWpfOu/dpxINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAZjgzMGU0ZDVjNjc3NmU3Mjk3YzljYzgwOTUwYTAyZmZlMjU5ZjdhNjkyMjViNTdmMmYwYjJiZDMyNDQ5YmYyYwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTl1uoOnC2IGAEIqCiYKJAgBEiDd+Sg2w9CntMdYWLT/GOwpzYrLoqBQyuisyEnZsow1BRAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            owner:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "f830e4d5c6776e7297c9cc80950a02ffe259f7a69225b57f2f0b2bd32449bf2c",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00de010327794a111e720a38fcc09eb529f70e2349a06ed0f3c7d64ca3af260a23ca1212205a0be69574538c95658e791c483718b4f93f9dfdb837dfed45751abee5ee6559",
          createdEventBlob:
            "CgMyLjESqAUKRQDeAQMneUoRHnIKOPzAnrUp9w4jSaBu0PPH1kyjryYKI8oSEiBaC+aVdFOMlWWOeRxINxi0+T+d/bg33+1FdRq+5e5lWRIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIge1xondo8M4krVn1Wdc2j42D+/9WPBhcvf/t8ppTDp5cQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00caac397e13a32359d6574bf8e7df52b063cc7816005024aa930b7b90ed367876ca121220252987ef4789822a9eee73ffbb32cb7a843606dd7672676ec0c27c708d271e8c",
          createdEventBlob:
            "CgMyLjESvQUKRQDKrDl+E6MjWdZXS/jn31KwY8x4FgBQJKqTC3uQ7TZ4dsoSEiAlKYfvR4mCKp7uc/+7Mst6hDYG3XZyZ27AwnxwjScejBINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE503WmpwtiBgBCKgomCiQIARIg4wtKPe6MIacRd+FD5vMPE+uvQghsGV37eCR+Veod+LoQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            owner:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-lock-s5",
            },
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 475,
              nodeId: 1,
              contractId:
                "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-lock-s5",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "sdk-lock-s5",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:00:58.188162Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI3AUSBMVxNYg=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 482,
              nodeId: 6,
              contractId:
                "00f6374781af724d090f081399f48810ab04a33556dfa71ca069b09e7336593f2bca1212206c0770d833562be8771e5ad364c651dbd1d6ec4c98b7333c463453c322038a2a",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "1.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:01:11.264246Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI6AUSBMVxNYg=",
      },
    ],
    transaction: {
      updateId:
        "1220f044a2a18496747bdcf85bfeeebb1071b1dcd03ab7e4552c1d049a8a97885d46",
      commandId:
        "ntt-private-send-64b850489aa5793b7dbbe2de3743d1018a57b9ebe35e0ee965405b96efe2f8ff",
      workflowId: "",
      effectiveAt: "2026-12-07T14:01:11.714313Z",
      events: [
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 0,
            contractId:
              "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              transceiverEmitterCid:
                "001e86c053f859eaeecd402885d80afba3b3763293a6fb86917f19a7c2ce6058d2ca12122091b0b09ab9670b204726049c608aeb9b7d88a7575c447b1bc69d6a5f3aefdda7",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              ledgerCid:
                "00de010327794a111e720a38fcc09eb529f70e2349a06ed0f3c7d64ca3af260a23ca1212205a0be69574538c95658e791c483718b4f93f9dfdb837dfed45751abee5ee6559",
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "15000000000.0000000000",
              nonce: "7",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00caac397e13a32359d6574bf8e7df52b063cc7816005024aa930b7b90ed367876ca121220252987ef4789822a9eee73ffbb32cb7a843606dd7672676ec0c27c708d271e8c",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
              expectedManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              owner:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1097aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004f994e5454080000000008f0d18077e5b8f9ad1f181015becc8e3f144e61402548390a1a218fd4f73aee77068bf100000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 4,
            contractId:
              "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              transfer: {
                sender:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                receiver:
                  "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-lock-s5",
                },
                requestedAt: "2026-12-07T14:01:11.714313Z",
                executeBefore: "2026-12-08T14:01:11.714313Z",
                inputHoldingCids: [
                  "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
                ],
                meta: {
                  values: {},
                },
              },
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00caac397e13a32359d6574bf8e7df52b063cc7816005024aa930b7b90ed367876ca121220252987ef4789822a9eee73ffbb32cb7a843606dd7672676ec0c27c708d271e8c",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
                  ],
                },
              },
              senderChangeCids: [
                "00211fd4873e1dc756512bd5ad07db1870fa25652a182d28f5b1d03c05df159b92ca121220604d7f2b12901761bc62a055b89e36bf1a079fd6f5123b3a2b06bcbb342f2bf7",
              ],
              meta: {
                values: {},
              },
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 6,
            contractId:
              "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: true,
          },
        },
        {
          CreatedEvent: {
            offset: 485,
            nodeId: 7,
            contractId:
              "00211fd4873e1dc756512bd5ad07db1870fa25652a182d28f5b1d03c05df159b92ca121220604d7f2b12901761bc62a055b89e36bf1a079fd6f5123b3a2b06bcbb342f2bf7",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "sdk-lock-s5",
              },
              owner:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:11.714313Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 8,
            contractId:
              "00caac397e13a32359d6574bf8e7df52b063cc7816005024aa930b7b90ed367876ca121220252987ef4789822a9eee73ffbb32cb7a843606dd7672676ec0c27c708d271e8c",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "sdk-lock-s5",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 485,
            nodeId: 9,
            contractId:
              "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "sdk-lock-s5",
              },
              owner:
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:11.714313Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 11,
            contractId:
              "00de010327794a111e720a38fcc09eb529f70e2349a06ed0f3c7d64ca3af260a23ca1212205a0be69574538c95658e791c483718b4f93f9dfdb837dfed45751abee5ee6559",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 485,
            nodeId: 12,
            contractId:
              "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:11.714313Z",
            packageName: "ntt",
            representativePackageId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 13,
            contractId:
              "001e86c053f859eaeecd402885d80afba3b3763293a6fb86917f19a7c2ce6058d2ca12122091b0b09ab9670b204726049c608aeb9b7d88a7575c447b1bc69d6a5f3aefdda7",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff1097aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004f994e5454080000000008f0d18077e5b8f9ad1f181015becc8e3f144e61402548390a1a218fd4f73aee77068bf100000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              payer:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "00babe112498ec2ddfbc26948ca562bd8254e304961d64abd7dc4e1a54ea03bd0dca121220e0c42fcb76ac5b1dc561596d29e8749043ca3c399c82021ece99562097c79a93",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                owner:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff1097aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f00910000000000000000000000000000000000000000000000000000000000000002f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004f994e5454080000000008f0d18077e5b8f9ad1f181015becc8e3f144e61402548390a1a218fd4f73aee77068bf100000000000000000000000000000000000000000000000000000000000000aa00020000",
                },
              },
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 14,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 485,
            nodeId: 15,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 485,
            nodeId: 16,
            contractId:
              "00babe112498ec2ddfbc26948ca562bd8254e304961d64abd7dc4e1a54ea03bd0dca121220e0c42fcb76ac5b1dc561596d29e8749043ca3c399c82021ece99562097c79a93",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              owner:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "f830e4d5c6776e7297c9cc80950a02ffe259f7a69225b57f2f0b2bd32449bf2c",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:11.714313Z",
            packageName: "wormhole-core",
            representativePackageId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a",
            acsDelta: false,
          },
        },
      ],
      offset: 485,
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      traceContext: {
        traceparent: "00-b19bb601f281eabf048df987fbc49caa-9efd843e0a98d408-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T14:01:11.734738Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
  },
  mint: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              replayNodeCid:
                "00bc770878e92dea985302424573579e236af326c90ccd7410ab429b4705fe19a4ca1212203e72977e99a8beaa91459cee145656bb925b7ad046b980b0ca6a28a026dab8cc",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001002916694489b844f168876703cc5f852f49e497e395875c70304fcc717143a04f0f3fe486bcd9ed4cb8e5a8dfb199076ed5cb12d8f6edf411be103e2d77309a1d016b16bc21000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba8234104c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620ba823410400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
              },
              recipient:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              depositPreapprovalCid:
                "00a8517c14e3f91504402f720e15c4922a9d746731b6fad3e6b54101d08f136e4cca1212206c3889c306084fbc381423b8fb413a53f8b37b75194ce7c5cb2ec405974a1a90",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-redeem-e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
      actAs: [
        "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          createdEventBlob:
            "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "00bc770878e92dea985302424573579e236af326c90ccd7410ab429b4705fe19a4ca1212203e72977e99a8beaa91459cee145656bb925b7ad046b980b0ca6a28a026dab8cc",
          createdEventBlob:
            "CgMyLjESsAUKRQC8dwh46S3qmFMCQkVzV54javMmyQzNdBCrQptHBf4ZpMoSEiA+cpd+mai+qpFFnO4UVla7klt60Ea5gLDKaiigJtq4zBINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTmnd2SnC2IGAEIqCiYKJAgBEiAinZwSegk0yxpvUmnbEe+P23qkaYKW1m+SCSlSxke/LxAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00a8517c14e3f91504402f720e15c4922a9d746731b6fad3e6b54101d08f136e4cca1212206c3889c306084fbc381423b8fb413a53f8b37b75194ce7c5cb2ec405974a1a90",
          createdEventBlob:
            "CgMyLjES4wUKRQCoUXwU4/kVBEAvcg4VxJIqnXRnMbb60+a1QQHQjxNuTMoSEiBsOInDBghPvDgUI7j7QTpT+LN7dRlM58XLLsQFl0oakBIDbnR0Gm4KQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczUtMDVlOGIxMDc6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpRCk9CTXdvcm1ob2xlLW50dDpiYWZhNzlhOTFjOGJhZjU4YWRlZWJhMWI1ZWM5NmUzM2ExOWEyNDc1ODQyMDNkYzdiMDAzMmM5OTRkNmEyYjRjKllTZGtVc2VyLXM1LTA1ZThiMTA3OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnAK7GnC2IGAEIqCiYKJAgBEiATCzeiYF2QYK5SBarpoIDH51qjk3+Xv/t91LkfNTMGsBAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
      ],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101&digest=e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b&recipient=SdkUser-s5-05e8b107%3A%3A1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          createdEventBlob:
            "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
            admin:
              "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "00bc770878e92dea985302424573579e236af326c90ccd7410ab429b4705fe19a4ca1212203e72977e99a8beaa91459cee145656bb925b7ad046b980b0ca6a28a026dab8cc",
          createdEventBlob:
            "CgMyLjESsAUKRQC8dwh46S3qmFMCQkVzV54javMmyQzNdBCrQptHBf4ZpMoSEiA+cpd+mai+qpFFnO4UVla7klt60Ea5gLDKaiigJtq4zBINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTmnd2SnC2IGAEIqCiYKJAgBEiAinZwSegk0yxpvUmnbEe+P23qkaYKW1m+SCSlSxke/LxAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            namespace:
              "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
            prefix: {
              tag: "DigestNibblePrefix",
              value: "",
            },
            consumed: {
              map: [],
            },
          },
        },
        {
          role: "DepositPreapproval",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "00a8517c14e3f91504402f720e15c4922a9d746731b6fad3e6b54101d08f136e4cca1212206c3889c306084fbc381423b8fb413a53f8b37b75194ce7c5cb2ec405974a1a90",
          createdEventBlob:
            "CgMyLjES4wUKRQCoUXwU4/kVBEAvcg4VxJIqnXRnMbb60+a1QQHQjxNuTMoSEiBsOInDBghPvDgUI7j7QTpT+LN7dRlM58XLLsQFl0oakBIDbnR0Gm4KQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczUtMDVlOGIxMDc6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpRCk9CTXdvcm1ob2xlLW50dDpiYWZhNzlhOTFjOGJhZjU4YWRlZWJhMWI1ZWM5NmUzM2ExOWEyNDc1ODQyMDNkYzdiMDAzMmM5OTRkNmEyYjRjKllTZGtVc2VyLXM1LTA1ZThiMTA3OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnAK7GnC2IGAEIqCiYKJAgBEiATCzeiYF2QYK5SBarpoIDH51qjk3+Xv/t91LkfNTMGsBAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            owner:
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 475,
              nodeId: 1,
              contractId:
                "00078ce7d901f0ef2816cd218e3b377f910532906f442475f112a497abb387eb4aca121220c9b01e517c3a81d3acdd41cb3f91c40151813461c4b398259c5f73f142e2b435",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-lock-s5",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "100.0000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "sdk-lock-s5",
                    },
                    amount: "100.0000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:00:58.188162Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI3AUSBMg7CGg=",
      },
    ],
    transaction: {
      updateId:
        "1220a35258573c33ebc9a3333d7bb580e147e0a26e37202e004a9a81be4268940113",
      commandId:
        "ntt-private-redeem-e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
      workflowId: "",
      effectiveAt: "2026-12-07T14:01:05.339507Z",
      events: [
        {
          ExercisedEvent: {
            offset: 478,
            nodeId: 0,
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              replayNodeCid:
                "00bc770878e92dea985302424573579e236af326c90ccd7410ab429b4705fe19a4ca1212203e72977e99a8beaa91459cee145656bb925b7ad046b980b0ca6a28a026dab8cc",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001002916694489b844f168876703cc5f852f49e497e395875c70304fcc717143a04f0f3fe486bcd9ed4cb8e5a8dfb199076ed5cb12d8f6edf411be103e2d77309a1d016b16bc21000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba8234104c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620ba823410400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
              },
              recipient:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              depositPreapprovalCid:
                "00a8517c14e3f91504402f720e15c4922a9d746731b6fad3e6b54101d08f136e4cca1212206c3889c306084fbc381423b8fb413a53f8b37b75194ce7c5cb2ec405974a1a90",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              decimals: "8",
              amount: {
                tag: "WireAmountUint64",
                value: "250000000.0000000000",
              },
              sourceToken: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000dd",
              },
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783",
              },
              recipientChain: "75",
              additionalPayload: {
                tag: "HexBytes",
                value: "",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 478,
            nodeId: 1,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 478,
            nodeId: 2,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001002916694489b844f168876703cc5f852f49e497e395875c70304fcc717143a04f0f3fe486bcd9ed4cb8e5a8dfb199076ed5cb12d8f6edf411be103e2d77309a1d016b16bc21000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba8234104c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620ba823410400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              namespace:
                "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
              replayNodeCid:
                "00bc770878e92dea985302424573579e236af326c90ccd7410ab429b4705fe19a4ca1212203e72977e99a8beaa91459cee145656bb925b7ad046b980b0ca6a28a026dab8cc",
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 5,
            exerciseResult: {
              _1: {
                version: "1",
                guardianSetIndex: "0",
                signatures: [
                  {
                    guardianIndex: "0",
                    r: {
                      tag: "EcdsaSignatureR",
                      value:
                        "2916694489b844f168876703cc5f852f49e497e395875c70304fcc717143a04f",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "0f3fe486bcd9ed4cb8e5a8dfb199076ed5cb12d8f6edf411be103e2d77309a1d",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796652065",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "0006620ba8234104",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620ba823410400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b16bc21000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba8234104c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620ba823410400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
                },
              },
              _2: "00c03c68b4d3c49e3b1f6cc057ea98a02c071a8ad0b92b6d5b9c73457d4f22ed93ca121220a157bb760c371aad3dd0f0e05349b9eeaad4cfaff5768bb06012e3df7cdc703e",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 478,
            nodeId: 4,
            contractId:
              "00bc770878e92dea985302424573579e236af326c90ccd7410ab429b4705fe19a4ca1212203e72977e99a8beaa91459cee145656bb925b7ad046b980b0ca6a28a026dab8cc",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "00c03c68b4d3c49e3b1f6cc057ea98a02c071a8ad0b92b6d5b9c73457d4f22ed93ca121220a157bb760c371aad3dd0f0e05349b9eeaad4cfaff5768bb06012e3df7cdc703e",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 478,
            nodeId: 5,
            contractId:
              "00c03c68b4d3c49e3b1f6cc057ea98a02c071a8ad0b92b6d5b9c73457d4f22ed93ca121220a157bb760c371aad3dd0f0e05349b9eeaad4cfaff5768bb06012e3df7cdc703e",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              namespace:
                "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:05.339507Z",
            packageName: "wormhole-core",
            representativePackageId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 478,
            nodeId: 7,
            contractId:
              "00a8517c14e3f91504402f720e15c4922a9d746731b6fad3e6b54101d08f136e4cca1212206c3889c306084fbc381423b8fb413a53f8b37b75194ce7c5cb2ec405974a1a90",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {},
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 478,
            nodeId: 8,
            contractId:
              "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              outputCids: [
                "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 478,
            nodeId: 9,
            contractId:
              "00e800c6f0423372a7ca186355ecd3181f7b8268995c9118198ccb79ae1c2f7882ca121220d13a7546d5f5fa82ef165409cf75745b57a46c4db76db3663f51e130392d63d1",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
              },
              owner:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:05.339507Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
      ],
      offset: 478,
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      traceContext: {
        traceparent: "00-32e4d75ad8dd24aba1fa7ebac3c045bc-44b218b3956cf8e3-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T14:01:05.358334Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001002916694489b844f168876703cc5f852f49e497e395875c70304fcc717143a04f0f3fe486bcd9ed4cb8e5a8dfb199076ed5cb12d8f6edf411be103e2d77309a1d016b16bc21000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba8234104c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620ba823410400000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              replayNodeCid:
                "007f42aa6318646cb989865f3d84050e1b2b3bbdba1102a48299649659de2033c2ca121220f65874fd393ac1979747c0512e0c4eb7d6a9e3a460a64f233047eb2afa77ec16",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001002b828405675e965d771df45cb737b854da547be6a63f8d369bdd0b55d7f8dc4b3f1509f48edf789604f9c6078ca03983c6313d29745edfa1a63a3d676851f59f016b16bc28000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba88baf3ec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba88baf3e00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
              },
              recipient:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ledgerCid:
                "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0062c896f8af8d972ae2f6a8946485080a54bb7ac58a722d7abe434b82fedafd1cca1212202236ca5247ae6ff2dbe18ae1dbb6d10966ce836ba5ad7004553ca4768d10baf6",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "ntt-private-redeem-c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232",
      actAs: [
        "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          createdEventBlob:
            "CgMyLjES0wwKRQDc3qEJr3Z909iS7Q4auRmFhlihciKmGZh/5+rfRVqkEMoSEiAONq/UDhdT6uorK9SOr0+TY/Mu2fXvUWWgRn683U9UdBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYwphOl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNQoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA3N2U1YjhmOWFkMWYxODEwMTViZWNjOGUzZjE0NGU2MTQwMjU0ODM5MGExYTIxOGZkNGY3M2FlZTc3MDY4YmYxCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIgKwH/clxQ0ErABgqnO6FGsmWm6mFxGnVa0oTPWa0YBZQQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "007f42aa6318646cb989865f3d84050e1b2b3bbdba1102a48299649659de2033c2ca121220f65874fd393ac1979747c0512e0c4eb7d6a9e3a460a64f233047eb2afa77ec16",
          createdEventBlob:
            "CgMyLjESsAUKRQB/QqpjGGRsuYmGXz2EBQ4bKzu9uhECpIKZZJZZ3iAzwsoSEiD2WHT9OTrBl5dHwFEuDE631qnjpGCmTyMwR+sq+nfsFhINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTlE7X2nC2IGAEIqCiYKJAgBEiAiSJ7ClNfQXr1jaf9Z2UedfZFnrTFsrlruqIu+etmcdhAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
          createdEventBlob:
            "CgMyLjES8QUKRQBDIRyFnc1PfQBdhZ+CHEoJ3o9fexsoIm3e0SD0tWgaVsoSEiA79FfvanxKEjj0+leMjBIcNva0dKHORgdFoxFfwsGkhxIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAPvWB/THzP094IcfsnCXXAxbETvJVb1R12fUvYxbBN5IyhISIIfoV2/noWGhtwoZeBF0eJa+3yXWLisO1gs4fcc0O5fDKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOQn+hKgLYgYAQioKJgokCAESIPFTBC78CrLD86NjpIrL2uwQ+gJlsMTuJ0TEqPFgjr6qEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
          createdEventBlob:
            "CgMyLjESuAUKRQD71gf0x8z9PeCHH7Jwl1wMWxE7yVW9Uddn1L2MWwTeSMoSEiCH6Fdv56FhobcKGXgRdHiWvt8l1i4rDtYLOH3HNDuXwxINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoPCg1CC3Nkay1sb2NrLXM1CmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOQn+hKgLYgYAQioKJgokCAESIEF2VnBAO5a3xP1M2/BqKyKdQdgAuFqfP1cBbsE0pKGlEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0062c896f8af8d972ae2f6a8946485080a54bb7ac58a722d7abe434b82fedafd1cca1212202236ca5247ae6ff2dbe18ae1dbb6d10966ce836ba5ad7004553ca4768d10baf6",
          createdEventBlob:
            "CgMyLjESsQUKRQBiyJb4r42XKuL2qJRkhQgKVLt6xYpyLXq+Q0uC/tr9HMoSEiAiNspSR65v8tvhiuHbttEJZs6Da6WtcARVPKR2jRC69hINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNS0wNWU4YjEwNzo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNSpZU2RrVXNlci1zNS0wNWU4YjEwNzo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5O7KrpwtiBgBCKgomCiQIARIgiFGCzdyVdeGWfW5UioGNS1EcbYdOq+88v6ZZDS3E99oQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
      ],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510&digest=c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232&recipient=SdkUser-s5-05e8b107%3A%3A1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          createdEventBlob:
            "CgMyLjES0wwKRQDc3qEJr3Z909iS7Q4auRmFhlihciKmGZh/5+rfRVqkEMoSEiAONq/UDhdT6uorK9SOr0+TY/Mu2fXvUWWgRn683U9UdBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYwphOl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNQoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA3N2U1YjhmOWFkMWYxODEwMTViZWNjOGUzZjE0NGU2MTQwMjU0ODM5MGExYTIxOGZkNGY3M2FlZTc3MDY4YmYxCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIgKwH/clxQ0ErABgqnO6FGsmWm6mFxGnVa0oTPWa0YBZQQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-lock-s5",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "77e5b8f9ad1f181015becc8e3f144e61402548390a1a218fd4f73aee77068bf1",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
          contractId:
            "007f42aa6318646cb989865f3d84050e1b2b3bbdba1102a48299649659de2033c2ca121220f65874fd393ac1979747c0512e0c4eb7d6a9e3a460a64f233047eb2afa77ec16",
          createdEventBlob:
            "CgMyLjESsAUKRQB/QqpjGGRsuYmGXz2EBQ4bKzu9uhECpIKZZJZZ3iAzwsoSEiD2WHT9OTrBl5dHwFEuDE631qnjpGCmTyMwR+sq+nfsFhINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlItECas4CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAAoKCghqBgoECgJiACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTlE7X2nC2IGAEIqCiYKJAgBEiAiSJ7ClNfQXr1jaf9Z2UedfZFnrTFsrlruqIu+etmcdhAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            consumer:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            namespace:
              "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
            prefix: {
              tag: "DigestNibblePrefix",
              value: "",
            },
            consumed: {
              map: [],
            },
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
          createdEventBlob:
            "CgMyLjES8QUKRQBDIRyFnc1PfQBdhZ+CHEoJ3o9fexsoIm3e0SD0tWgaVsoSEiA79FfvanxKEjj0+leMjBIcNva0dKHORgdFoxFfwsGkhxIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAPvWB/THzP094IcfsnCXXAxbETvJVb1R12fUvYxbBN5IyhISIIfoV2/noWGhtwoZeBF0eJa+3yXWLisO1gs4fcc0O5fDKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOQn+hKgLYgYAQioKJgokCAESIPFTBC78CrLD86NjpIrL2uwQ+gJlsMTuJ0TEqPFgjr6qEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
          createdEventBlob:
            "CgMyLjESuAUKRQD71gf0x8z9PeCHH7Jwl1wMWxE7yVW9Uddn1L2MWwTeSMoSEiCH6Fdv56FhobcKGXgRdHiWvt8l1i4rDtYLOH3HNDuXwxINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoPCg1CC3Nkay1sb2NrLXM1CmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOQn+hKgLYgYAQioKJgokCAESIEF2VnBAO5a3xP1M2/BqKyKdQdgAuFqfP1cBbsE0pKGlEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-lock-s5",
            },
            owner:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "0062c896f8af8d972ae2f6a8946485080a54bb7ac58a722d7abe434b82fedafd1cca1212202236ca5247ae6ff2dbe18ae1dbb6d10966ce836ba5ad7004553ca4768d10baf6",
          createdEventBlob:
            "CgMyLjESsQUKRQBiyJb4r42XKuL2qJRkhQgKVLt6xYpyLXq+Q0uC/tr9HMoSEiAiNspSR65v8tvhiuHbttEJZs6Da6WtcARVPKR2jRC69hINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNS0wNWU4YjEwNzo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNSpZU2RrVXNlci1zNS0wNWU4YjEwNzo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5O7KrpwtiBgBCKgomCiQIARIgiFGCzdyVdeGWfW5UioGNS1EcbYdOq+88v6ZZDS3E99oQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            owner:
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-lock-s5",
            },
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
    holdings: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 482,
              nodeId: 6,
              contractId:
                "00f6374781af724d090f081399f48810ab04a33556dfa71ca069b09e7336593f2bca1212206c0770d833562be8771e5ad364c651dbd1d6ec4c98b7333c463453c322038a2a",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "1.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                    },
                    amount: "1.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:01:11.264246Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI6AUSBBIIxok=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 485,
              nodeId: 7,
              contractId:
                "00211fd4873e1dc756512bd5ad07db1870fa25652a182d28f5b1d03c05df159b92ca121220604d7f2b12901761bc62a055b89e36bf1a079fd6f5123b3a2b06bcbb342f2bf7",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-lock-s5",
                },
                owner:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "98.5000000000",
              },
              createdEventBlob: "",
              interfaceViews: [
                {
                  interfaceId:
                    "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
                  viewStatus: {
                    code: 0,
                    message: "",
                    details: [],
                  },
                  viewValue: {
                    owner:
                      "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                      id: "sdk-lock-s5",
                    },
                    amount: "98.5000000000",
                    lock: null,
                    meta: {
                      values: {},
                    },
                  },
                  implementationPackageId:
                    "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
                },
              ],
              witnessParties: [
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:01:11.714313Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI8AUSBBIIxok=",
      },
    ],
    transaction: {
      updateId:
        "12206e72e86839622bab579852cf219277a6b00c862bc2cad707b31c15fe19b0cc3b",
      commandId:
        "ntt-private-redeem-c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232",
      workflowId: "",
      effectiveAt: "2026-12-07T14:01:17.729507Z",
      events: [
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 0,
            contractId:
              "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              replayNodeCid:
                "007f42aa6318646cb989865f3d84050e1b2b3bbdba1102a48299649659de2033c2ca121220f65874fd393ac1979747c0512e0c4eb7d6a9e3a460a64f233047eb2afa77ec16",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001002b828405675e965d771df45cb737b854da547be6a63f8d369bdd0b55d7f8dc4b3f1509f48edf789604f9c6078ca03983c6313d29745edfa1a63a3d676851f59f016b16bc28000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba88baf3ec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba88baf3e00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
              },
              recipient:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ledgerCid:
                "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0062c896f8af8d972ae2f6a8946485080a54bb7ac58a722d7abe434b82fedafd1cca1212202236ca5247ae6ff2dbe18ae1dbb6d10966ce836ba5ad7004553ca4768d10baf6",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 17,
            exerciseResult: {
              _1: "004930cc0b1428f1efc72c90772062e3df416e5154102b4f7345f37761251e5646ca121220364b014c9c9c46b5bd26cfa4a6ecbbd004077fddb3970d4a9ac968336fe8f6c1",
              _2: {
                decimals: "8",
                amount: {
                  tag: "WireAmountUint64",
                  value: "50000000.0000000000",
                },
                sourceToken: {
                  tag: "UniversalAddress",
                  value:
                    "00000000000000000000000000000000000000000000000000000000000000dd",
                },
                recipientAddress: {
                  tag: "UniversalAddress",
                  value:
                    "f932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783",
                },
                recipientChain: "75",
                additionalPayload: {
                  tag: "HexBytes",
                  value: "",
                },
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 2,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
            actingParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 3,
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001002b828405675e965d771df45cb737b854da547be6a63f8d369bdd0b55d7f8dc4b3f1509f48edf789604f9c6078ca03983c6313d29745edfa1a63a3d676851f59f016b16bc28000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba88baf3ec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba88baf3e00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
              },
              consumer:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              namespace:
                "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
              replayNodeCid:
                "007f42aa6318646cb989865f3d84050e1b2b3bbdba1102a48299649659de2033c2ca121220f65874fd393ac1979747c0512e0c4eb7d6a9e3a460a64f233047eb2afa77ec16",
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              _1: {
                version: "1",
                guardianSetIndex: "0",
                signatures: [
                  {
                    guardianIndex: "0",
                    r: {
                      tag: "EcdsaSignatureR",
                      value:
                        "2b828405675e965d771df45cb737b854da547be6a63f8d369bdd0b55d7f8dc4b",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "3f1509f48edf789604f9c6078ca03983c6313d29745edfa1a63a3d676851f59f",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796652072",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "0006620ba88baf3e",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba88baf3e00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b16bc28000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba88baf3ec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba88baf3e00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232",
                },
              },
              _2: "00ab8f6e57190fc66d9a915f4309466d42d0cbc7ee3e299a34f45b0d50b71c67b6ca121220f96c3a2fa409462e0c4884f6045d377f12a32b9033d5c0cb1b58908d397ff461",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 5,
            contractId:
              "007f42aa6318646cb989865f3d84050e1b2b3bbdba1102a48299649659de2033c2ca121220f65874fd393ac1979747c0512e0c4eb7d6a9e3a460a64f233047eb2afa77ec16",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
            interfaceId: null,
            choice: "ConsumeDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "00ab8f6e57190fc66d9a915f4309466d42d0cbc7ee3e299a34f45b0d50b71c67b6ca121220f96c3a2fa409462e0c4884f6045d377f12a32b9033d5c0cb1b58908d397ff461",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 489,
            nodeId: 6,
            contractId:
              "00ab8f6e57190fc66d9a915f4309466d42d0cbc7ee3e299a34f45b0d50b71c67b6ca121220f96c3a2fa409462e0c4884f6045d377f12a32b9033d5c0cb1b58908d397ff461",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              namespace:
                "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:17.729507Z",
            packageName: "wormhole-core",
            representativePackageId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 9,
            contractId:
              "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              transfer: {
                sender:
                  "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                receiver:
                  "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-lock-s5",
                },
                requestedAt: "2026-12-07T14:01:17.729507Z",
                executeBefore: "2026-12-08T14:01:17.729507Z",
                inputHoldingCids: [
                  "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
                ],
                meta: {
                  values: {},
                },
              },
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "0062c896f8af8d972ae2f6a8946485080a54bb7ac58a722d7abe434b82fedafd1cca1212202236ca5247ae6ff2dbe18ae1dbb6d10966ce836ba5ad7004553ca4768d10baf6",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 14,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "0003cf71e76b63735213ea24cf0162718c3f9333aeffb4bd78496c4d5bef846058ca121220608fe387369092ad985fd92604ef0f7a5a7c60048395bd28cd3acb0af11cd184",
                  ],
                },
              },
              senderChangeCids: [
                "00028602bbbd93ad1459b93ac6f464e5704c522eae7ababd82b90b7ca14f2a43d7ca121220b44f6659a110fe05e98ab844a825db58323908dca7ae0e3f7fca430f5e5bb00a",
              ],
              meta: {
                values: {},
              },
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 11,
            contractId:
              "00fbd607f4c7ccfd3de0871fb270975c0c5b113bc955bd51d767d4bd8c5b04de48ca12122087e8576fe7a161a1b70a197811747896bedf25d62e2b0ed60b387dc7343b97c3",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 11,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 489,
            nodeId: 12,
            contractId:
              "00028602bbbd93ad1459b93ac6f464e5704c522eae7ababd82b90b7ca14f2a43d7ca121220b44f6659a110fe05e98ab844a825db58323908dca7ae0e3f7fca430f5e5bb00a",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "sdk-lock-s5",
              },
              owner:
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:17.729507Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 13,
            contractId:
              "0062c896f8af8d972ae2f6a8946485080a54bb7ac58a722d7abe434b82fedafd1cca1212202236ca5247ae6ff2dbe18ae1dbb6d10966ce836ba5ad7004553ca4768d10baf6",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "sdk-lock-s5",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "0003cf71e76b63735213ea24cf0162718c3f9333aeffb4bd78496c4d5bef846058ca121220608fe387369092ad985fd92604ef0f7a5a7c60048395bd28cd3acb0af11cd184",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 489,
            nodeId: 14,
            contractId:
              "0003cf71e76b63735213ea24cf0162718c3f9333aeffb4bd78496c4d5bef846058ca121220608fe387369092ad985fd92604ef0f7a5a7c60048395bd28cd3acb0af11cd184",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "sdk-lock-s5",
              },
              owner:
                "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:17.729507Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 489,
            nodeId: 16,
            contractId:
              "0043211c859dcd4f7d005d859f821c4a09de8f5f7b1b28226dded120f4b5681a56ca1212203bf457ef6a7c4a1238f4fa578c8c121c36f6b474a1ce460745a3115fc2c1a487",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "00028602bbbd93ad1459b93ac6f464e5704c522eae7ababd82b90b7ca14f2a43d7ca121220b44f6659a110fe05e98ab844a825db58323908dca7ae0e3f7fca430f5e5bb00a",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            lastDescendantNodeId: 17,
            exerciseResult:
              "004930cc0b1428f1efc72c90772062e3df416e5154102b4f7345f37761251e5646ca121220364b014c9c9c46b5bd26cfa4a6ecbbd004077fddb3970d4a9ac968336fe8f6c1",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 489,
            nodeId: 17,
            contractId:
              "004930cc0b1428f1efc72c90772062e3df416e5154102b4f7345f37761251e5646ca121220364b014c9c9c46b5bd26cfa4a6ecbbd004077fddb3970d4a9ac968336fe8f6c1",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "00028602bbbd93ad1459b93ac6f464e5704c522eae7ababd82b90b7ca14f2a43d7ca121220b44f6659a110fe05e98ab844a825db58323908dca7ae0e3f7fca430f5e5bb00a",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            signatories: [
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            ],
            observers: [],
            createdAt: "2026-12-07T14:01:17.729507Z",
            packageName: "ntt",
            representativePackageId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
            acsDelta: false,
          },
        },
      ],
      offset: 489,
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      traceContext: {
        traceparent: "00-9b26ff77bad08480067fbc7533d3efae-ebd38da781eee965-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T14:01:17.755415Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001002b828405675e965d771df45cb737b854da547be6a63f8d369bdd0b55d7f8dc4b3f1509f48edf789604f9c6078ca03983c6313d29745edfa1a63a3d676851f59f016b16bc28000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba88baf3ec89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba88baf3e00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
        createdEventBlob:
          "CgMyLjES0wwKRQDc3qEJr3Z909iS7Q4auRmFhlihciKmGZh/5+rfRVqkEMoSEiAONq/UDhdT6uorK9SOr0+TY/Mu2fXvUWWgRn683U9UdBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYwphOl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKDwoNQgtzZGstbG9jay1zNQoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkA3N2U1YjhmOWFkMWYxODEwMTViZWNjOGUzZjE0NGU2MTQwMjU0ODM5MGExYTIxOGZkNGY3M2FlZTc3MDY4YmYxCtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwwoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50A2JpwtiBgBCKgomCiQIARIgKwH/clxQ0ErABgqnO6FGsmWm6mFxGnVa0oTPWa0YBZQQHg==",
        synchronizerId:
          "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        createArgument: {
          namespace:
            "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          guardianGovernance:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          nttCustody:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "77e5b8f9ad1f181015becc8e3f144e61402548390a1a218fd4f73aee77068bf1",
          },
          peers: [
            [
              "2",
              {
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                transceiverAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                decimals: "18",
              },
            ],
          ],
          factory: {
            tag: "TransferFactoryCid",
            value:
              "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          },
          paused: false,
          configEpoch: "2",
        },
      },
      {
        role: "CoreState",
        templateId:
          "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
        contractId:
          "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
        createdEventBlob:
          "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
        synchronizerId:
          "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          chainId: "75",
          governanceChainId: "1",
          governanceContract: {
            tag: "EmitterAddress",
            value:
              "0000000000000000000000000000000000000000000000000000000000000004",
          },
          guardianSetIndex: "0",
          guardianSets: [
            [
              "0",
              {
                members: [
                  {
                    address: {
                      tag: "GuardianAddress",
                      value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                    },
                    publicKey: {
                      tag: "GuardianPublicKey",
                      value:
                        "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                    },
                  },
                ],
              },
            ],
          ],
          messageFee: "0",
          messageFeeGovernanceTimestampSeconds: null,
          feeInstrument: {
            admin:
              "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          genesisGuardianSetIndex: "0",
        },
      },
      {
        role: "covering ReplayNode",
        templateId:
          "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
        contractId:
          "00cee5f5830676de3b00064eb561a2e7757655ba2fb04d3ff0dccef1a433049715ca121220db2feb8513337be58d01db006c5ccd8bd242e3a7bfe397484f576ae47814cf8a",
        createdEventBlob:
          "CgMyLjES+gYKRQDO5fWDBnbeOwAGTrVhoud1dlW6L7BNP/DczvGkMwSXFcoSEiDbL+uFEzN75Y0B2wBsXM2L0kLjp7/jl0hPV2rkeBTPihINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIpsEapgECmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6N2UyZTdlYzdjZjExZWIzNjIwM2ZkOTQ3Zjk5MDU3MDc4NWZlZTgxZDljNjZiZmMxNzE5OGRlMDU4OTZjZjU5NgocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAArTAQrQAWrNAQrKAQrHAWLEAQpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDNjMGJkZWQxNjUyZWRkNzk3MGFkZDgyM2NjMDdhNGQzNDYzNWU0Y2Q5YjljYTNiMDcwNDIwMDA0Y2I4ZDQ1NDESAgoACmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAYzhlNzA0Y2M2OTE1NjY2N2RjOGE3YTMyYTNkZTk5NjU3MjQ2ZDFhNzVkNGM0MmY5NjQ3ODhjNmNiZTM4NjIzMhICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5THSRqQtiBgBCKgomCiQIARIgsJamJWEAT66+vx6VsimmtMmBUzbjABjCaonHjE9O4EQQHg==",
        synchronizerId:
          "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        createArgument: {
          consumer:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          guardianGovernance:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          namespace:
            "ntt:7e2e7ec7cf11eb36203fd947f990570785fee81d9c66bfc17198de05896cf596",
          prefix: {
            tag: "DigestNibblePrefix",
            value: "",
          },
          consumed: {
            map: [
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "3c0bded1652edd7970add823cc07a4d34635e4cd9b9ca3b070420004cb8d4541",
                },
                {},
              ],
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232",
                },
                {},
              ],
            ],
          },
        },
      },
      {
        role: "LockedLedger",
        templateId:
          "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "00dfa2ae2f39e70c576cc4ddb51a85806b4894134e6ffb32aa680854b6cf474c63ca121220d44d37317fa48ac631f6a645a053d87635ad9d5bb00875ae2bb779864da0cde2",
        createdEventBlob:
          "CgMyLjESqAUKRQDfoq4vOecMV2zE3bUahYBrSJQTTm/7MqpoCFS2z0dMY8oSEiDUTTcxf6SKxjH2pkWgU9h2Na2dW7AIda4rt3mGTaDN4hIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDk3YWE5ZmMzMTk5MDI4OTlhNjIwNzA3OGQ2YzFhOWZkZGE4MWEzZjM1NTc4OTM4NzQ5MmQxZTkxZDk4ZmQ1MTAKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5THSRqQtiBgBCKgomCiQIARIgaGPtHTKmCnGVGNXGuPum6gHOF3mgf+9CAUWMuedqbsMQHg==",
        synchronizerId:
          "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          },
          balance: "0.0000000000",
          custodyHoldingCids: [],
        },
      },
      {
        role: "committed TransferFactory",
        templateId:
          "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
        contractId:
          "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
        createdEventBlob:
          "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
        synchronizerId:
          "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
        },
      },
    ],
    missing: [
      {
        role: "recipient TransferPreapproval",
        reason: "no matching contract visible to the reader parties",
      },
    ],
  },
  mintNotFound: {
    error:
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s5-2d0cd0f1::1220a54430... and this deployment's instrument",
    requestId: "9547bf14270c5ba81564ab84edc1f34e",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 0008d24e5d3ed702469035619fe53e79ab0b1d3bc527b66db7de7282c31a351932ca1212203ef9b72928464a763fd840a5b831f6b03ace3b3be9f4b9a768da153aa5d5df7f",
      correlationId: "4392fc51-db17-4fb5-bd51-2de4a5acab03",
      traceId: "066560000647a0b2ad9ffa9d825f5ad8",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "066560000647a0b2ad9ffa9d825f5ad8",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-07T14:01:41.658806Z', submissionId: '4392fc51-db17-4fb5-bd51-2de4a5acab03', actAs: ['SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba'], commandId: 'ntt-private-send-7049c0886bcf1ac862809f1af7d602e811d6c1c6b431bbaa71fcdeee5c80c271', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "0008d24e5d3ed702469035619fe53e79ab0b1d3bc527b66db7de7282c31a351932ca1212203ef9b72928464a763fd840a5b831f6b03ace3b3be9f4b9a768da153aa5d5df7f",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"cf411c048c9120bd7bd41e876748dd11","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b,Set(SdkUser-s5-05e8b107::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba))","completion_offset":"478","accepted":"true","psid":"synchronizer-1::12203211a0c5...::37-0","category":"10","tid":"cf411c048c9120bd7bd41e876748dd11","definite_answer":"true","existingSubmissionId":"Some(7f817dfb-0743-4f74-aab3-48ef8d54a897)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"96a11805-449b-4a5e-973c-94a79102e6ac","traceId":"c9c6299ab73d9ed3c7bc7e58b1282c6a","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 019a56e7:Wormhole.Core.Replay:ReplayNode:ConsumeDigest on contract 00c03c68b4 (#4)\\n    in choice 019a56e7:Wormhole.Core.State:CoreState:VerifyAndConsumeVAA on contract 00c6c56ba6 (#2)\\n    in choice 613e71d0:Wormhole.Ntt.Manager:NttManager:Mint on contract 00be4e3d2f (#0)\\n    in exercise command 613e71d0:Wormhole.Ntt.Manager:NttManager:Mint on contract 00be4e3d2f.\\n","category":"9","tid":"c9c6299ab73d9ed3c7bc7e58b1282c6a","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-07T14:01:11.227336Z\', submissionId: \'96a11805-449b-4a5e-973c-94a79102e6ac\', actAs: [\'SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba\'], commandId: \'ntt-private-redeem-e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"ed9d87cd-e7e9-4d00-ba87-0391bdd0370c","traceId":"b5e34aa8290213bf328bf9c4b3b394b7","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 019a56e7:Wormhole.Core.Replay:ReplayNode:ConsumeDigest on contract 00ab8f6e57 (#5)\\n    in choice 019a56e7:Wormhole.Core.State:CoreState:VerifyAndConsumeVAA on contract 00c6c56ba6 (#3)\\n    in choice 613e71d0:Wormhole.Ntt.Manager:NttManager:Release on contract 00dcdea109 (#0)\\n    in exercise command 613e71d0:Wormhole.Ntt.Manager:NttManager:Release on contract 00dcdea109.\\n","category":"9","tid":"b5e34aa8290213bf328bf9c4b3b394b7","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-07T14:01:23.718191Z\', submissionId: \'ed9d87cd-e7e9-4d00-ba87-0391bdd0370c\', actAs: [\'SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba\'], commandId: \'ntt-private-redeem-c8e704cc69156667dc8a7a32a3de99657246d1a75d4c42f964788c6cbe386232\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseBelowLedger: {
    vaa: "01000000000100a3dee04bbb2373ed3ed09de8d331612e827e77027b2464992933e6d943c3b6a9032cfee42ba59786653650dca638f4b72c828c83822b284b97cb551c925f5d0b016b16bc39000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620ba9913dadc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd51000910000000000000000000000000000000000000000000000000006620ba9913dad00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
    replayError:
      '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"4504bc76-f972-468f-861c-14b19be8c0f1","traceId":"816175040e62f9c64f099744d2c7d5be","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 019a56e7:Wormhole.Core.Replay:ReplayNode:ConsumeDigest on contract 00cee5f583 (#5)\\n    in choice 019a56e7:Wormhole.Core.State:CoreState:VerifyAndConsumeVAA on contract 00c6c56ba6 (#3)\\n    in choice 613e71d0:Wormhole.Ntt.Manager:NttManager:Release on contract 00dcdea109 (#0)\\n    in exercise command 613e71d0:Wormhole.Ntt.Manager:NttManager:Release on contract 00dcdea109.\\n","category":"9","tid":"816175040e62f9c64f099744d2c7d5be","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-07T14:01:35.226439Z\', submissionId: \'4504bc76-f972-468f-861c-14b19be8c0f1\', actAs: [\'SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba\'], commandId: \'ntt-private-redeem-3c0bded1652edd7970add823cc07a4d34635e4cd9b9ca3b070420004cb8d4541\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  },
  executed: {
    vaa: "01000000000100dccfda0ea50e5a8d5c493d0150b9be8c569b48309402c7f4d7634fd7a31ed636776e578be81ae53c78a73d5c6799cf8f7a3da57798bb14c8deca1a2838cb7b61006b16bc4b000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620baaaa11e5c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f10100910000000000000000000000000000000000000000000000000006620baaaa11e500000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000ddf932882575c9c94c7169e1b266f10caac82eb265278e1fb6fd4621f737e4d783004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101&digest=142326b81e88c83b862811333b2831b9a6769dd66ee57270dd529d64c996ff45",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            createdEventBlob:
              "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              namespace:
                "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
              admin:
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              nttCustody:
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              reserveCustodian:
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
              },
              peers: [
                [
                  "2",
                  {
                    managerAddress: {
                      tag: "NttManagerAddress",
                      value:
                        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    transceiverAddress: {
                      tag: "EmitterAddress",
                      value:
                        "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    decimals: "18",
                  },
                ],
              ],
              factory: {
                tag: "BurnMintFactoryCid",
                value:
                  "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            createdEventBlob:
              "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              chainId: "75",
              governanceChainId: "1",
              governanceContract: {
                tag: "EmitterAddress",
                value:
                  "0000000000000000000000000000000000000000000000000000000000000004",
              },
              guardianSetIndex: "0",
              guardianSets: [
                [
                  "0",
                  {
                    members: [
                      {
                        address: {
                          tag: "GuardianAddress",
                          value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                        },
                        publicKey: {
                          tag: "GuardianPublicKey",
                          value:
                            "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                        },
                      },
                    ],
                  },
                ],
              ],
              messageFee: "0",
              messageFeeGovernanceTimestampSeconds: null,
              feeInstrument: {
                admin:
                  "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
            contractId:
              "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
            createdEventBlob:
              "CgMyLjESngUKRQA2wmnFo/oMqWWBydZP1hAoU/wRWzjHGWMH88XDqaPk9MoSEiCFj6dQl82w0agz8svhHgQ8hFuzRFKKufN2YfuY6+6DGxINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAY2U2ZmM4NTQzNzc4M2Q5YTgzZTRmYWQ2M2EyZTZmMDEyZTBiOTRmYWE5ZDhiZWVlYjBmYjFhMzBmYTVjMzQwMwoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTn2H36oC2IGAEIqCiYKJAgBEiC3rqiMoFjXMQwXpn3BHWVge0eHL28xSNeXwGX+PElhDhAe",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              owner:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "ce6fc85437783d9a83e4fad63a2e6f012e0b94faa9d8beeeb0fb1a30fa5c3403",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "00c03c68b4d3c49e3b1f6cc057ea98a02c071a8ad0b92b6d5b9c73457d4f22ed93ca121220a157bb760c371aad3dd0f0e05349b9eeaad4cfaff5768bb06012e3df7cdc703e",
            createdEventBlob:
              "CgMyLjESkgYKRQDAPGi008SeOx9swFfqmKAsBxqK0LkrbVucc0V9TyLtk8oSEiChV7t2DDcarT3Q8OBTSbnuqtTPr/V2i7BgEuPffNxwPhINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIrMDarADCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAApsCmpqaApmCmRiYgpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQGUyOGRkYWM5MWM5YjVkMWM5MTRiMzE1MjMxZWVjMDA4NjIwYTMzYzcwNTY5MDg0ZWExYzkwYTAwNGNhNTk4OWISAgoAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOXO4I6gLYgYAQioKJgokCAESIMj0SO6dShJbxNz8PkrNbpo89YXjPhNNX81Mc3C/JjwiEB4=",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              namespace:
                "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
                    },
                    {},
                  ],
                ],
              },
            },
          },
        ],
        missing: [],
      },
    },
    after: {
      flowUrl:
        "/v1/flows/set-peer?manager=845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101&digest=142326b81e88c83b862811333b2831b9a6769dd66ee57270dd529d64c996ff45",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            createdEventBlob:
              "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              namespace:
                "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
              admin:
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              nttCustody:
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              reserveCustodian:
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
              },
              peers: [
                [
                  "2",
                  {
                    managerAddress: {
                      tag: "NttManagerAddress",
                      value:
                        "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    transceiverAddress: {
                      tag: "EmitterAddress",
                      value:
                        "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                    },
                    decimals: "18",
                  },
                ],
              ],
              factory: {
                tag: "BurnMintFactoryCid",
                value:
                  "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
            contractId:
              "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
            createdEventBlob:
              "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              chainId: "75",
              governanceChainId: "1",
              governanceContract: {
                tag: "EmitterAddress",
                value:
                  "0000000000000000000000000000000000000000000000000000000000000004",
              },
              guardianSetIndex: "0",
              guardianSets: [
                [
                  "0",
                  {
                    members: [
                      {
                        address: {
                          tag: "GuardianAddress",
                          value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                        },
                        publicKey: {
                          tag: "GuardianPublicKey",
                          value:
                            "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                        },
                      },
                    ],
                  },
                ],
              ],
              messageFee: "0",
              messageFeeGovernanceTimestampSeconds: null,
              feeInstrument: {
                admin:
                  "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
            contractId:
              "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
            createdEventBlob:
              "CgMyLjESngUKRQA2wmnFo/oMqWWBydZP1hAoU/wRWzjHGWMH88XDqaPk9MoSEiCFj6dQl82w0agz8svhHgQ8hFuzRFKKufN2YfuY6+6DGxINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAY2U2ZmM4NTQzNzc4M2Q5YTgzZTRmYWQ2M2EyZTZmMDEyZTBiOTRmYWE5ZDhiZWVlYjBmYjFhMzBmYTVjMzQwMwoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTn2H36oC2IGAEIqCiYKJAgBEiC3rqiMoFjXMQwXpn3BHWVge0eHL28xSNeXwGX+PElhDhAe",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              owner:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "ce6fc85437783d9a83e4fad63a2e6f012e0b94faa9d8beeeb0fb1a30fa5c3403",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.Replay:ReplayNode",
            contractId:
              "0095dc35ecfcf041edb6f918c491fde081bdf6f0dae180866475c70e6eb7908803ca1212203b0dc5d0dcc4f527fd48f61a128594926ffd7535db0aefe5ba59404a78332763",
            createdEventBlob:
              "CgMyLjES+gYKRQCV3DXs/PBB7bb5GMSR/eCBvfbw2uGAhmR1xw5ut5CIA8oSEiA7DcXQ3MT1J/1I9hoShZSSb/11NdsK7+W6WUBKeDMnYxINd29ybWhvbGUtY29yZRpmCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GgpSZXBsYXlOb2RlIpsEapgECmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMAocChpyGAoSRGlnZXN0TmliYmxlUHJlZml4EgJCAArTAQrQAWrNAQrKAQrHAWLEAQpgClpyWAoSRGlnZXN0TmliYmxlU3VmZml4EkJCQDE0MjMyNmI4MWU4OGM4M2I4NjI4MTEzMzNiMjgzMWI5YTY3NjlkZDY2ZWU1NzI3MGRkNTI5ZDY0Yzk5NmZmNDUSAgoACmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAZTI4ZGRhYzkxYzliNWQxYzkxNGIzMTUyMzFlZWMwMDg2MjBhMzNjNzA1NjkwODRlYTFjOTBhMDA0Y2E1OTg5YhICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5+XCqqgtiBgBCKgomCiQIARIgBY9rHBPXLrJblvnn0W7Grx64BPiyobXQzcONbNFXMN4QHg==",
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            createArgument: {
              consumer:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              guardianGovernance:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              namespace:
                "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
              prefix: {
                tag: "DigestNibblePrefix",
                value: "",
              },
              consumed: {
                map: [
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "142326b81e88c83b862811333b2831b9a6769dd66ee57270dd529d64c996ff45",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "e28ddac91c9b5d1c914b315231eec008620a33c70569084ea1c90a004ca5989b",
                    },
                    {},
                  ],
                ],
              },
            },
          },
        ],
        missing: [],
      },
    },
  },
  pause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-4852236f83805b558fd77d52b1b5cab0060150607f68ed82a7d8dab4771eccfb",
      actAs: [
        "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 436,
              nodeId: 1,
              contractId:
                "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
              templateId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
                admin:
                  "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                guardianGovernance:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                nttCustody:
                  "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                reserveCustodian:
                  "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQC+Tj0vE7rM109VTtHYC/kUrdcFwil6smLQf+odthg9EcoSEiAqQIiYaWN6wZkcO+xOOI4RdONmSJQ0MtfeJOK1uMAHARIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOeXXaqcLYgYAQioKJgokCAESIJOK2t5bOEG4yjC8zJ6sQX7BTkq7yAl+rymaprNM4UyUEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:00:53.223397Z",
              packageName: "ntt",
              representativePackageId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIhwUSBD4ZYbA=",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0073a75abebe46f4e9c7bab5b7345d577ea562acc54d51a82610932a63f5b44918ca121220e3d3b2ab05533f31c0fff9ecec4ca27095a4b2064dc711df989ba5f9c9ed197f",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-66371e9b8fb1608a42fec36de54b8802508e7c54fab98d375d4d9a646f0e973b",
      actAs: [
        "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 507,
              nodeId: 1,
              contractId:
                "0073a75abebe46f4e9c7bab5b7345d577ea562acc54d51a82610932a63f5b44918ca121220e3d3b2ab05533f31c0fff9ecec4ca27095a4b2064dc711df989ba5f9c9ed197f",
              templateId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
                admin:
                  "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                guardianGovernance:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                nttCustody:
                  "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                reserveCustodian:
                  "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
                },
                paused: true,
                configEpoch: "2",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBzp1q+vkb06ce6tbc0XVd+pWKsxU1RqCYQkypj9bRJGMoSEiDj07KrBVM/McD/+ezsTKJwlaSyBk3HEd+Ym6X5ye0ZfxIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAEKBAoCGAQqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhObhMBqsLYgYAQioKJgokCAESIJWKrtUTuCpB8s5CFAgbC0YfBermaneh36PYfByxsW3lEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:01:53.743032Z",
              packageName: "ntt",
              representativePackageId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIxgYSBLns8Kg=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00be4e3d2f13baccd74f554ed1d80bf914add705c2297ab262d07fea1db6183d11ca1212202a40889869637ac1991c3bec4e388e1174e36648943432d7de24e2b5b8c00701",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  setPeerFull: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00acbb1b382f57caacdf07cb0a4a2182c594e9ff77d04b4947988e69a23225b5a8ca121220e21225b7d6ecf96d7f6bf2e54a0e206c785c1200de4a1cb12e40797ffccb1328",
            choice: "SetPeer",
            choiceArgument: {
              chainId: "21",
              peer: {
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a5a",
                },
                transceiverAddress: {
                  tag: "EmitterAddress",
                  value:
                    "5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b",
                },
                decimals: "9",
              },
              transceiverEmitterCid:
                "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
              coreStateCid:
                "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-bffd0bf1dd9cfb90895bdec1b11459b2f444b08e474944edae35d17c6a1bd974",
      actAs: [
        "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
          createdEventBlob:
            "CgMyLjESngUKRQA2wmnFo/oMqWWBydZP1hAoU/wRWzjHGWMH88XDqaPk9MoSEiCFj6dQl82w0agz8svhHgQ8hFuzRFKKufN2YfuY6+6DGxINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAY2U2ZmM4NTQzNzc4M2Q5YTgzZTRmYWQ2M2EyZTZmMDEyZTBiOTRmYWE5ZDhiZWVlYjBmYjFhMzBmYTVjMzQwMwoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTn2H36oC2IGAEIqCiYKJAgBEiC3rqiMoFjXMQwXpn3BHWVge0eHL28xSNeXwGX+PElhDhAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
      ],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 510,
              nodeId: 1,
              contractId:
                "00acbb1b382f57caacdf07cb0a4a2182c594e9ff77d04b4947988e69a23225b5a8ca121220e21225b7d6ecf96d7f6bf2e54a0e206c785c1200de4a1cb12e40797ffccb1328",
              templateId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
                admin:
                  "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                guardianGovernance:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                nttCustody:
                  "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                reserveCustodian:
                  "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "BurnMintFactoryCid",
                  value:
                    "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
                },
                paused: false,
                configEpoch: "3",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQCsuxs4L1fKrN8HywpKIYLFlOn/d9BLSUeYjmmiMiW1qMoSEiDiEiW31uz5bX9r8uVKDiBseFwSAN5KHLEuQHl//MsTKBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOQx4YasLYgYAQioKJgokCAESIHHrCSDXH/rk7RT3LasADBryALcy6zOakjB9vDPkhKipEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:01:59.717900Z",
              packageName: "ntt",
              representativePackageId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIyAYSBBdTR8Q=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00acbb1b382f57caacdf07cb0a4a2182c594e9ff77d04b4947988e69a23225b5a8ca121220e21225b7d6ecf96d7f6bf2e54a0e206c785c1200de4a1cb12e40797ffccb1328",
          createdEventBlob:
            "CgMyLjES6g0KRQCsuxs4L1fKrN8HywpKIYLFlOn/d9BLSUeYjmmiMiW1qMoSEiDiEiW31uz5bX9r8uVKDiBseFwSAN5KHLEuQHl//MsTKBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6M2ZjYTE1MWZjOGYzYzM4ODNkNDM2ODQ2OTk3YWE1NmQ4ODliODAwMWEwMDBhOTU4NjlkNmFiOWEzZDgwNjFiMApiCmA6XlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYgpgOl5TZGtCdXJuQWRtaW4tczUtNDBiNWYwNGI6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAODQ1ZGVlNjVlZmMyOTRmMTllODcyMjA5YzBlZWM2ZjUzMTc2ODU0ZWZlNDE0Y2FlNGI2N2EzYWRlNWE1ZjEwMQoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKUQpPQk13b3JtaG9sZS1udHQ6YmFmYTc5YTkxYzhiYWY1OGFkZWViYTFiNWVjOTZlMzNhMTlhMjQ3NTg0MjAzZGM3YjAwMzJjOTk0ZDZhMmI0YwoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJANmZjNGY0NThkZDE1ZWMwMzkxYjRhODc3ZGJhMzk3ZjExYTJlZDg2OWI5NDk0YzViNTNlM2VmMTk5ZjliYzRhMArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNS00MGI1ZjA0Yjo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOQx4YasLYgYAQioKJgokCAESIHHrCSDXH/rk7RT3LasADBryALcy6zOakjB9vDPkhKipEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:3fca151fc8f3c3883d436846997aa56d889b8001a000a95869d6ab9a3d8061b0",
            admin:
              "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "6fc4f458dd15ec0391b4a877dba397f11a2ed869b9494c5b53e3ef199f9bc4a0",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "BurnMintFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "3",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "0036c269c5a3fa0ca96581c9d64fd6102853fc115b38c7196307f3c5c3a9a3e4f4ca121220858fa75097cdb0d1a833f2cbe11e043c845bb344528ab9f37661fb98ebee831b",
          createdEventBlob:
            "CgMyLjESngUKRQA2wmnFo/oMqWWBydZP1hAoU/wRWzjHGWMH88XDqaPk9MoSEiCFj6dQl82w0agz8svhHgQ8hFuzRFKKufN2YfuY6+6DGxINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAY2U2ZmM4NTQzNzc4M2Q5YTgzZTRmYWQ2M2EyZTZmMDEyZTBiOTRmYWE5ZDhiZWVlYjBmYjFhMzBmYTVjMzQwMwoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTn2H36oC2IGAEIqCiYKJAgBEiC3rqiMoFjXMQwXpn3BHWVge0eHL28xSNeXwGX+PElhDhAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            owner:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "ce6fc85437783d9a83e4fad63a2e6f012e0b94faa9d8beeeb0fb1a30fa5c3403",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00acbb1b382f57caacdf07cb0a4a2182c594e9ff77d04b4947988e69a23225b5a8ca121220e21225b7d6ecf96d7f6bf2e54a0e206c785c1200de4a1cb12e40797ffccb1328",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  setOwner: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-4035258f6dc82c9784719f599a225e873a3766d2a4d5025f6496b8f192e10050",
      actAs: [
        "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 463,
              nodeId: 1,
              contractId:
                "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
              templateId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:4430cfac704ccfaea6c2839cc7fdb8ad09f7fb275534cfc3696ca224471b2b38",
                admin:
                  "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                guardianGovernance:
                  "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                nttCustody:
                  "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                reserveCustodian:
                  "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                  id: "sdk-owned-s5",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "f09a0c2ee4b7f3965f5ab8feed1b750490eaeb0b8b95b4e9d14d15b10c15ed04",
                },
                peers: [
                  [
                    "2",
                    {
                      managerAddress: {
                        tag: "NttManagerAddress",
                        value:
                          "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      transceiverAddress: {
                        tag: "EmitterAddress",
                        value:
                          "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                      },
                      decimals: "18",
                    },
                  ],
                ],
                factory: {
                  tag: "TransferFactoryCid",
                  value:
                    "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQAZ20DUMwJ0N0qt4geawGnc30zvDzPM7VdFig9spePUbcoSEiBdJ1gCnuTUGH0ad6sgPnFQNuz1dYxNQq5Jz0EjglVb2hIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6NDQzMGNmYWM3MDRjY2ZhZWE2YzI4MzljYzdmZGI4YWQwOWY3ZmIyNzU1MzRjZmMzNjk2Y2EyMjQ0NzFiMmIzOApjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhChAKDkIMc2RrLW93bmVkLXM1ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGYwOWEwYzJlZTRiN2YzOTY1ZjVhYjhmZWVkMWI3NTA0OTBlYWViMGI4Yjk1YjRlOWQxNGQxNWIxMGMxNWVkMDQK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALyei0ar9FvDAgsuHrp2ki2hlApA7bj0eDDSIegSfcePyhISINmI9Pj2nEaYMut9OAT64cAHDYVziu1nGRDCiEaR1EvDCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhKl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50wOhpwtiBgBCKgomCiQIARIgyOCqDJ4t/VKPXbghjekTIbfFhonbE0nTVL7Kpqkp81gQHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              signatories: [
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
                "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ],
              observers: [],
              createdAt: "2026-12-07T14:00:56.773587Z",
              packageName: "ntt",
              representativePackageId:
                "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI0wUSBOkTZBI=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          createdEventBlob:
            "CgMyLjESrQ0KRQAZ20DUMwJ0N0qt4geawGnc30zvDzPM7VdFig9spePUbcoSEiBdJ1gCnuTUGH0ad6sgPnFQNuz1dYxNQq5Jz0EjglVb2hIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6NDQzMGNmYWM3MDRjY2ZhZWE2YzI4MzljYzdmZGI4YWQwOWY3ZmIyNzU1MzRjZmMzNjk2Y2EyMjQ0NzFiMmIzOApjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhChAKDkIMc2RrLW93bmVkLXM1ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGYwOWEwYzJlZTRiN2YzOTY1ZjVhYjhmZWVkMWI3NTA0OTBlYWViMGI4Yjk1YjRlOWQxNGQxNWIxMGMxNWVkMDQK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALyei0ar9FvDAgsuHrp2ki2hlApA7bj0eDDSIegSfcePyhISINmI9Pj2nEaYMut9OAT64cAHDYVziu1nGRDCiEaR1EvDCgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhKl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE50wOhpwtiBgBCKgomCiQIARIgyOCqDJ4t/VKPXbghjekTIbfFhonbE0nTVL7Kpqkp81gQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:4430cfac704ccfaea6c2839cc7fdb8ad09f7fb275534cfc3696ca224471b2b38",
            admin:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-owned-s5",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "f09a0c2ee4b7f3965f5ab8feed1b750490eaeb0b8b95b4e9d14d15b10c15ed04",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "0012a5152bb6810c95a3887b4223b1499e7e4d321476103f1da43da19a68a19c4dca1212206e8f15a93979e449f953d251fd93999f9aca5085974857b122f7738105bb5124",
          createdEventBlob:
            "CgMyLjESngUKRQASpRUrtoEMlaOIe0IjsUmefk0yFHYQPx2kPaGaaKGcTcoSEiBujxWpOXnkSflT0lH9k5mfmspQhZdIV7Ei93OBBbtRJBINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAOTBmMmI2MDg4NWJjNjFkNWMzMGQ3Mjc1MzRmZmUzOGE1Nzk1ODE0NWNmMjc4YWRjNTcxZTM3OTk5M2RlNDc5YwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnTA6GnC2IGAEIqCiYKJAgBEiCxV9diKyQjcSwJ6MkFzXzwjv9MlmtqPlvudIUb/wr96BAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            owner:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "90f2b60885bc61d5c30d727534ffe38a57958145cf278adc571e379993de479c",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002f119af103a02f19e3900848c5404b49b1d520d52fe33eaa3767cdb1fff8a6e8ca1212201b79cbcd730f8598561088bc5d376536974b945315db813b727e66333cccdb4c",
          createdEventBlob:
            "CgMyLjESgQYKRQAvEZrxA6AvGeOQCEjFQEtJsdUg1S/jPqo3Z82x//im6MoSEiAbecvNcw+FmFYQiLxdN2U2l0uUUxXbgTtyfmYzPMzbTBIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhMl9TZGtPd25lZEFkbWluLXM1LWZiOWEwZjU4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTlCSJunC2IGAEIqCiYKJAgBEiCtYdyYe/lyesQIag+DgOMxVjuxTL9LwT9vUcp4XdfOwxAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            admin:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "0019db40d4330274374aade2079ac069dcdf4cef0f33cced57458a0f6ca5e3d46dca1212205d2758029ee4d4187d1a77ab203e715036ecf5758c4d42ae49cf412382555bda",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00aa8d06fa9c62e2a76abdb375d1896d3a1066867f6b14cf56cc97e70b45d711bdca121220129116d1ace7426a8cd982141c0feffc545abc405d3dbd45a8494208ccab36ad",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  accept: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00aeb4e2d27405c401481018567a9d618a02378bb2e9edc051e4840b09987c605aca121220416b50ef2b6df6ab2bcbfe110b940d934cb00e14a6b7150654e03395e37e19fb",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              ledgerCid:
                "002f119af103a02f19e3900848c5404b49b1d520d52fe33eaa3767cdb1fff8a6e8ca1212201b79cbcd730f8598561088bc5d376536974b945315db813b727e66333cccdb4c",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
              },
              extraArgs: {
                context: {
                  values: {},
                },
                meta: {
                  values: {},
                },
              },
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-4ae171f5b99fb43505d51e8859f866df709e5800f078ecec7ee0d80fd05d3cc2",
      actAs: [
        "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
      ],
      disclosedContracts: [
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00aeb4e2d27405c401481018567a9d618a02378bb2e9edc051e4840b09987c605aca121220416b50ef2b6df6ab2bcbfe110b940d934cb00e14a6b7150654e03395e37e19fb",
          createdEventBlob:
            "CgMyLjES7Q4KRQCutOLSdAXEAUgQGFZ6nWGKAjeLsuntwFHkhAsJmHxgWsoSEiBBa1DvK232qyvL/hELlA2TTLAOFKa3FQZU4DOV434Z+xIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6NDQzMGNmYWM3MDRjY2ZhZWE2YzI4MzljYzdmZGI4YWQwOWY3ZmIyNzU1MzRjZmMzNjk2Y2EyMjQ0NzFiMmIzOApjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhChAKDkIMc2RrLW93bmVkLXM1ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGYwOWEwYzJlZTRiN2YzOTY1ZjVhYjhmZWVkMWI3NTA0OTBlYWViMGI4Yjk1YjRlOWQxNGQxNWIxMGMxNWVkMDQK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALyei0ar9FvDAgsuHrp2ki2hlApA7bj0eDDSIegSfcePyhISINmI9Pj2nEaYMut9OAT64cAHDYVziu1nGRDCiEaR1EvDCgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM1LTJkMGNkMGYxOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhMlpTZGtPdGhlci1zNS0yZDBjZDBmMTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5sQ+LrQtiBgBCKgomCiQIARIgNZ+yER7REgdsJS72/qR6XX0YQGjvoc+zJakdw/cu2WYQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
        {
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002f119af103a02f19e3900848c5404b49b1d520d52fe33eaa3767cdb1fff8a6e8ca1212201b79cbcd730f8598561088bc5d376536974b945315db813b727e66333cccdb4c",
          createdEventBlob:
            "CgMyLjESgQYKRQAvEZrxA6AvGeOQCEjFQEtJsdUg1S/jPqo3Z82x//im6MoSEiAbecvNcw+FmFYQiLxdN2U2l0uUUxXbgTtyfmYzPMzbTBIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhMl9TZGtPd25lZEFkbWluLXM1LWZiOWEwZjU4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTlCSJunC2IGAEIqCiYKJAgBEiCtYdyYe/lyesQIag+DgOMxVjuxTL9LwT9vUcp4XdfOwxAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
        },
      ],
      synchronizerId:
        "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
      packageIdSelectionPreference: [
        "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00aeb4e2d27405c401481018567a9d618a02378bb2e9edc051e4840b09987c605aca121220416b50ef2b6df6ab2bcbfe110b940d934cb00e14a6b7150654e03395e37e19fb",
          createdEventBlob:
            "CgMyLjES7Q4KRQCutOLSdAXEAUgQGFZ6nWGKAjeLsuntwFHkhAsJmHxgWsoSEiBBa1DvK232qyvL/hELlA2TTLAOFKa3FQZU4DOV434Z+xIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6NDQzMGNmYWM3MDRjY2ZhZWE2YzI4MzljYzdmZGI4YWQwOWY3ZmIyNzU1MzRjZmMzNjk2Y2EyMjQ0NzFiMmIzOApjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmMKYTpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhChAKDkIMc2RrLW93bmVkLXM1ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGYwOWEwYzJlZTRiN2YzOTY1ZjVhYjhmZWVkMWI3NTA0OTBlYWViMGI4Yjk1YjRlOWQxNGQxNWIxMGMxNWVkMDQK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFALyei0ar9FvDAgsuHrp2ki2hlApA7bj0eDDSIegSfcePyhISINmI9Pj2nEaYMut9OAT64cAHDYVziu1nGRDCiEaR1EvDCgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM1LTJkMGNkMGYxOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYSpfU2RrTnR0Q3VzdG9keS1zNS1jODEyYTc2ZDo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhMlpTZGtPdGhlci1zNS0yZDBjZDBmMTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5sQ+LrQtiBgBCKgomCiQIARIgNZ+yER7REgdsJS72/qR6XX0YQGjvoc+zJakdw/cu2WYQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:4430cfac704ccfaea6c2839cc7fdb8ad09f7fb275534cfc3696ca224471b2b38",
            admin:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-owned-s5",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "f09a0c2ee4b7f3965f5ab8feed1b750490eaeb0b8b95b4e9d14d15b10c15ed04",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "1",
            pendingAdmin:
              "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "0012a5152bb6810c95a3887b4223b1499e7e4d321476103f1da43da19a68a19c4dca1212206e8f15a93979e449f953d251fd93999f9aca5085974857b122f7738105bb5124",
          createdEventBlob:
            "CgMyLjESngUKRQASpRUrtoEMlaOIe0IjsUmefk0yFHYQPx2kPaGaaKGcTcoSEiBujxWpOXnkSflT0lH9k5mfmspQhZdIV7Ei93OBBbtRJBINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAOTBmMmI2MDg4NWJjNjFkNWMzMGQ3Mjc1MzRmZmUzOGE1Nzk1ODE0NWNmMjc4YWRjNTcxZTM3OTk5M2RlNDc5YwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnTA6GnC2IGAEIqCiYKJAgBEiCxV9diKyQjcSwJ6MkFzXzwjv9MlmtqPlvudIUb/wr96BAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            owner:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "90f2b60885bc61d5c30d727534ffe38a57958145cf278adc571e379993de479c",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "002f119af103a02f19e3900848c5404b49b1d520d52fe33eaa3767cdb1fff8a6e8ca1212201b79cbcd730f8598561088bc5d376536974b945315db813b727e66333cccdb4c",
          createdEventBlob:
            "CgMyLjESgQYKRQAvEZrxA6AvGeOQCEjFQEtJsdUg1S/jPqo3Z82x//im6MoSEiAbecvNcw+FmFYQiLxdN2U2l0uUUxXbgTtyfmYzPMzbTBIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpjCmE6X1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAxMTZmZDZkM2QzMDhkM2M3Yzc2NzdmZjJmYTAwOWQwZjJjM2U4ZjMxNGFhY2JmOWFkMDQ4MDA5ODE1OWMyZjE5ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhMl9TZGtPd25lZEFkbWluLXM1LWZiOWEwZjU4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTlCSJunC2IGAEIqCiYKJAgBEiCtYdyYe/lyesQIag+DgOMxVjuxTL9LwT9vUcp4XdfOwxAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            admin:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "00aeb4e2d27405c401481018567a9d618a02378bb2e9edc051e4840b09987c605aca121220416b50ef2b6df6ab2bcbfe110b940d934cb00e14a6b7150654e03395e37e19fb",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00aa8d06fa9c62e2a76abdb375d1896d3a1066867f6b14cf56cc97e70b45d711bdca121220129116d1ace7426a8cd982141c0feffc545abc405d3dbd45a8494208ccab36ad",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
  acceptBack: {
    flowUrl:
      "/v1/flows/transfer?manager=116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00bd5dda1373ef1cb1c04e726420daf54c698a6050f7f5cfba11d3e248b314ef02ca1212208ce7f8ac724d971425a4e69fad99f1ab60c9cedd6d77593bdbbd6bc9a527df6c",
          createdEventBlob:
            "CgMyLjES6A4KRQC9XdoTc+8cscBOcmQg2vVMaYpgUPf1z7oR0+JIsxTvAsoSEiCM5/isck2XFCWk5p+tmfGrYMnO3W13WTvbvWvJpSffbBIDbnR0GmYKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi9Qlq8gkKSApGQkRudHQ6NDQzMGNmYWM3MDRjY2ZhZWE2YzI4MzljYzdmZGI4YWQwOWY3ZmIyNzU1MzRjZmMzNjk2Y2EyMjQ0NzFiMmIzOApeClw6WlNka090aGVyLXM1LTJkMGNkMGYxOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKYwphOl9TZGtOdHRDdXN0b2R5LXM1LWM4MTJhNzZkOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpeClw6WlNka090aGVyLXM1LTJkMGNkMGYxOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoFCgMYlgEKBAoCGAQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDExNmZkNmQzZDMwOGQzYzdjNzY3N2ZmMmZhMDA5ZDBmMmMzZThmMzE0YWFjYmY5YWQwNDgwMDk4MTU5YzJmMTkKBAoCGAQKhAEKgQFqfwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKEAoOQgxzZGstb3duZWQtczUKEAoOegwKCkxvY2tVbmxvY2sKBAoCGBQKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAZjA5YTBjMmVlNGI3ZjM5NjVmNWFiOGZlZWQxYjc1MDQ5MGVhZWIwYjhiOTViNGU5ZDE0ZDE1YjEwYzE1ZWQwNArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KElRyYW5zZmVyRmFjdG9yeUNpZBJHSkUAvJ6LRqv0W8MCCy4eunaSLaGUCkDtuPR4MNIh6BJ9x4/KEhIg2Yj0+PacRpgy6304BPrhwAcNhXOK7WcZEMKIRpHUS8MKBAoCEAAKBAoCGAQKZwplUmMKYTpfU2RrT3duZWRBZG1pbi1zNS1mYjlhMGY1ODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqX1Nka050dEN1c3RvZHktczUtYzgxMmE3NmQ6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhKlpTZGtPdGhlci1zNS0yZDBjZDBmMTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEyX1Nka093bmVkQWRtaW4tczUtZmI5YTBmNTg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOfkJ+q0LYgYAQioKJgokCAESIIc5+/k5AGFWwzE8uVQ1P6e2yeT5nYdTwytIaxoTT6jHEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            namespace:
              "ntt:4430cfac704ccfaea6c2839cc7fdb8ad09f7fb275534cfc3696ca224471b2b38",
            admin:
              "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            nttCustody:
              "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            reserveCustodian:
              "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "sdk-owned-s5",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "f09a0c2ee4b7f3965f5ab8feed1b750490eaeb0b8b95b4e9d14d15b10c15ed04",
            },
            peers: [
              [
                "2",
                {
                  managerAddress: {
                    tag: "NttManagerAddress",
                    value:
                      "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  transceiverAddress: {
                    tag: "EmitterAddress",
                    value:
                      "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                  },
                  decimals: "18",
                },
              ],
            ],
            factory: {
              tag: "TransferFactoryCid",
              value:
                "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
            },
            paused: false,
            configEpoch: "2",
            pendingAdmin:
              "SdkOwnedAdmin-s5-fb9a0f58::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:Emitter",
          contractId:
            "0012a5152bb6810c95a3887b4223b1499e7e4d321476103f1da43da19a68a19c4dca1212206e8f15a93979e449f953d251fd93999f9aca5085974857b122f7738105bb5124",
          createdEventBlob:
            "CgMyLjESngUKRQASpRUrtoEMlaOIe0IjsUmefk0yFHYQPx2kPaGaaKGcTcoSEiBujxWpOXnkSflT0lH9k5mfmspQhZdIV7Ei93OBBbtRJBINd29ybWhvbGUtY29yZRpiCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczUtZDRkOTUxMzg6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAOTBmMmI2MDg4NWJjNjFkNWMzMGQ3Mjc1MzRmZmUzOGE1Nzk1ODE0NWNmMjc4YWRjNTcxZTM3OTk5M2RlNDc5YwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTnTA6GnC2IGAEIqCiYKJAgBEiCxV9diKyQjcSwJ6MkFzXzwjv9MlmtqPlvudIUb/wr96BAe",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            owner:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "90f2b60885bc61d5c30d727534ffe38a57958145cf278adc571e379993de479c",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "019a56e725ea0f84f0a5de9aa48a07da7a056a4020c65276cc110f7a64e87e3a:Wormhole.Core.State:CoreState",
          contractId:
            "00c6c56ba67fcc3bbc224b552f3d9821c2f9e0b8315c5d33c168c8d7236cd67237ca1212200163394e6a0c8c72a2eef068c9798c59deb9b469d2e16cb1676b4ad93bf4630a",
          createdEventBlob:
            "CgMyLjESowkKRQDGxWumf8w7vCJLVS89mCHC+eC4MVxdM8FoyNcjbNZyN8oSEiABYzlOagyMcqLu8GjJeYxZ3rm0adLhbLFna0rZO/RjChINd29ybWhvbGUtY29yZRpkCkAwMTlhNTZlNzI1ZWEwZjg0ZjBhNWRlOWFhNDhhMDdkYTdhMDU2YTQwMjBjNjUyNzZjYzExMGY3YTY0ZTg3ZTNhEghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNS00ZjFkZjAzYTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM1LTliMzk3MGJlOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNS05YjM5NzBiZTo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OS0ppwtiBgBCKgomCiQIARIgR7v5fJU5MlgaTC2hoD+I5bCRcC9TPiTEhnVwId02i1MQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            chainId: "75",
            governanceChainId: "1",
            governanceContract: {
              tag: "EmitterAddress",
              value:
                "0000000000000000000000000000000000000000000000000000000000000004",
            },
            guardianSetIndex: "0",
            guardianSets: [
              [
                "0",
                {
                  members: [
                    {
                      address: {
                        tag: "GuardianAddress",
                        value: "befa429d57cd18b7f8a4d91a2da9ab4af05d0fbe",
                      },
                      publicKey: {
                        tag: "GuardianPublicKey",
                        value:
                          "04d4a4629979f0c9fa0f0bb54edf33f87c8c5a1f42c0350a30d68f7e967023e34e495a8ebf5101036d0fd66e3b0a8c7c61b65fceeaf487ab3cd1b5b7b50beb7970",
                      },
                    },
                  ],
                },
              ],
            ],
            messageFee: "0",
            messageFeeGovernanceTimestampSeconds: null,
            feeInstrument: {
              admin:
                "SdkFeeInstrumentAdmin-s5-4f1df03a::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s5-9b3970be::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00e7711ac75d6968de7ea314b6618fcb824eb7b4c7e40794d756e24f010d532f6bca121220275b8cb5aeeee4454a59a28d3daf43557e35c75492ee220193aa2ac9431be7de",
          createdEventBlob:
            "CgMyLjES9wUKRQDncRrHXWlo3n6jFLZhj8uCTre0x+QHlNdW4k8BDVMva8oSEiAnW4y1ru7kRUpZoo09r0NVfjXHVJLuIgGTqirJQxvn3hIDbnR0GmcKQDYxM2U3MWQwNGY5ZGI3Nzk5ZTAxZWQ2NmY3ZTAzMmI3MGNlMzUzZWM3NTAzMGM2OWRiMzk1MDExMTA4OTY5ODkSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsUCasICCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpeClw6WlNka090aGVyLXM1LTJkMGNkMGYxOjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMTE2ZmQ2ZDNkMzA4ZDNjN2M3Njc3ZmYyZmEwMDlkMGYyYzNlOGYzMTRhYWNiZjlhZDA0ODAwOTgxNTljMmYxOQoQCg4yDDAuMDAwMDAwMDAwMAoECgJaACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM1LWQ0ZDk1MTM4OjoxMjIwYTU0NDMwM2E5NGJlZjRkYWJiYmU5ZWMyZDM1ZTQ2MTJlY2EyNjBkZGMzYWY1MTIxOGQ0NThmOGQ2MjAwZTJiYTJaU2RrT3RoZXItczUtMmQwY2QwZjE6OjEyMjBhNTQ0MzAzYTk0YmVmNGRhYmJiZTllYzJkMzVlNDYxMmVjYTI2MGRkYzNhZjUxMjE4ZDQ1OGY4ZDYyMDBlMmJhOTQV560LYgYAQioKJgokCAESIHH9bzTlvTX10/aaXQPWQBPx6R/uNlmpyoXI6m8hmmCXEB4=",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            admin:
              "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
            },
            balance: "0.0000000000",
            custodyHoldingCids: [],
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00bc9e8b46abf45bc3020b2e1eba76922da1940a40edb8f47830d221e8127dc78fca121220d988f4f8f69c469832eb7d3804fae1c0070d85738aed671910c2884691d44bc3",
          createdEventBlob:
            "CgMyLjES0wMKRQC8notGq/RbwwILLh66dpItoZQKQO249Hgw0iHoEn3Hj8oSEiDZiPT49pxGmDLrfTgE+uHABw2Fc4rtZxkQwohGkdRLwxINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNS1kNGQ5NTEzODo6MTIyMGE1NDQzMDNhOTRiZWY0ZGFiYmJlOWVjMmQzNWU0NjEyZWNhMjYwZGRjM2FmNTEyMThkNDU4ZjhkNjIwMGUyYmE5OAlSpwtiBgBCKgomCiQIARIgCNJ40NIPC7WLr8HUZg0fVQOBGSH40XYXOqFlmB60SaUQHg==",
          synchronizerId:
            "synchronizer-1::12203211a0c5e0ccb8d536f4060d9c2088a2af11e6c7db759d7ad742d39fc15445ae",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          },
        },
      ],
      missing: [
        {
          role: "custodian TransferPreapproval",
          reason: "no matching contract visible to the reader parties",
        },
      ],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "116fd6d3d308d3c7c7677ff2fa009d0f2c3e8f314aacbf9ad0480098159c2f19",
          contractId:
            "00bd5dda1373ef1cb1c04e726420daf54c698a6050f7f5cfba11d3e248b314ef02ca1212208ce7f8ac724d971425a4e69fad99f1ab60c9cedd6d77593bdbbd6bc9a527df6c",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-owned-s5",
          },
          reserveCustodian:
            "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOther-s5-2d0cd0f1::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
        {
          managerAddress:
            "845dee65efc294f19e872209c0eec6f53176854efe414cae4b67a3ade5a5f101",
          contractId:
            "00aa8d06fa9c62e2a76abdb375d1896d3a1066867f6b14cf56cc97e70b45d711bdca121220129116d1ace7426a8cd982141c0feffc545abc405d3dbd45a8494208ccab36ad",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "wormhole-ntt:bafa79a91c8baf58adeeba1b5ec96e33a19a247584203dc7b0032c994d6a2b4c",
          },
          reserveCustodian:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s5-40b5f04b::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
            "21": {
              managerAddress:
                "5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
              transceiverAddress:
                "5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d5d",
              decimals: 8,
            },
          },
        },
        {
          managerAddress:
            "97aa9fc319902899a6207078d6c1a9fdda81a3f355789387492d1e91d98fd510",
          contractId:
            "00dcdea109af767dd3d892ed0e1ab919858658a17222a619987fe7eadf455aa410ca1212200e36afd40e1753eaea2b2bd48eaf4f9363f32ed9f5ef5165a0467ebcdd4f5474",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
            id: "sdk-lock-s5",
          },
          reserveCustodian:
            "SdkNttCustody-s5-c812a76d::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s5-d4d95138::1220a544303a94bef4dabbbe9ec2d35e4612eca260ddc3af51218d458f8d6200e2ba",
          peers: {
            "2": {
              managerAddress:
                "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              transceiverAddress:
                "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              decimals: 18,
            },
          },
        },
      ],
    },
  },
};
