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
        "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      managerAddress:
        "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
      tokenDecimals: 10,
      instrumentId: "sdk-owned-s6",
      reserveCustodian:
        "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      transceiverAddress:
        "86125db4fd1f33e35c42f1b61d2d798c3ea335844a6f1e37ac3200a9463298c7",
    },
    guardianGovernance:
      "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
    burning: {
      admin:
        "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      managerAddress:
        "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
      tokenDecimals: 8,
      instrumentId:
        "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
      reserveCustodian:
        "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      transceiverAddress:
        "b229011e53b76ffc0fcb24fa5cdaf0cc3947c0f46cf3214f4ba48320e16d0372",
    },
    locking: {
      admin:
        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      instrumentAdmin:
        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      managerAddress:
        "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
      tokenDecimals: 10,
      instrumentId: "sdk-lock-s6",
      reserveCustodian:
        "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      transceiverAddress:
        "d60abb96e6684be7f4a10eadd2b922dc2fd145296c39dadde9e45a7702b11c8d",
    },
    nttCustody:
      "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
    user: "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
    other:
      "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
  },
  managers: {
    managers: [
      {
        managerAddress:
          "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
        contractId:
          "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
        chainId: 75,
        managerId: "1",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          id: "sdk-lock-s6",
        },
        reserveCustodian:
          "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
          "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
        contractId:
          "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
        chainId: 75,
        managerId: "2",
        tokenConfig: "LockUnlock",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          id: "sdk-owned-s6",
        },
        reserveCustodian:
          "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
        paused: false,
        tokenDecimals: 10,
        admin:
          "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
          "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
        contractId:
          "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
        chainId: 75,
        managerId: "0",
        tokenConfig: "BurnMint",
        instrumentId: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
        },
        reserveCustodian:
          "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
        paused: false,
        tokenDecimals: 8,
        admin:
          "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              transceiverEmitterCid:
                "00d5ab90a84b30b3e7d5a9019fd7786ebd6a43e84a8c4a12df98af2e76688d2b4bca121220008557a7dd4183349350f5a2d375798fbf6c0dae2af654f6b91ebe680443c9e1",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000",
              nonce: "1791910588",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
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
                  "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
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
        "ntt-private-send-4b7cca5493c5763292a613f6ed68eed834875351d2457b9acd65e6953ea227f1",
      actAs: [
        "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          createdEventBlob:
            "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00d5ab90a84b30b3e7d5a9019fd7786ebd6a43e84a8c4a12df98af2e76688d2b4bca121220008557a7dd4183349350f5a2d375798fbf6c0dae2af654f6b91ebe680443c9e1",
          createdEventBlob:
            "CgMyLjESngUKRQDVq5CoSzCz59WpAZ/XeG69akPoSoxKEt+Yry52aI0rS8oSEiAAhVen3UGDNJNQ9aLTdXmPv2wNrir2VPa5Hr5oBEPJ4RINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjIyOTAxMWU1M2I3NmZmYzBmY2IyNGZhNWNkYWYwY2MzOTQ3YzBmNDZjZjMyMTRmNGJhNDgzMjBlMTZkMDM3MgoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTk06LI6DmIGAEIqCiYKJAgBEiAfYwniUMlMEzyMeGy8p5w/JVijNR7FZVmkfr+55wqHVRAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          createdEventBlob:
            "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00d5ab90a84b30b3e7d5a9019fd7786ebd6a43e84a8c4a12df98af2e76688d2b4bca121220008557a7dd4183349350f5a2d375798fbf6c0dae2af654f6b91ebe680443c9e1",
          createdEventBlob:
            "CgMyLjESngUKRQDVq5CoSzCz59WpAZ/XeG69akPoSoxKEt+Yry52aI0rS8oSEiAAhVen3UGDNJNQ9aLTdXmPv2wNrir2VPa5Hr5oBEPJ4RINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjIyOTAxMWU1M2I3NmZmYzBmY2IyNGZhNWNkYWYwY2MzOTQ3YzBmNDZjZjMyMTRmNGJhNDgzMjBlMTZkMDM3MgoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTk06LI6DmIGAEIqCiYKJAgBEiAfYwniUMlMEzyMeGy8p5w/JVijNR7FZVmkfr+55wqHVRAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "b229011e53b76ffc0fcb24fa5cdaf0cc3947c0f46cf3214f4ba48320e16d0372",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              offset: 1173,
              nodeId: 1,
              contractId:
                "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:19.078936Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI8QsSBJJgLwc=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1176,
              nodeId: 10,
              contractId:
                "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:22.882508Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI+QsSBJJgLwc=",
      },
    ],
    transaction: {
      updateId:
        "122093fbb7002403da7b11a2310c4711f501c66896e9bee0bc1b7455fee5bee2f0a1",
      commandId:
        "ntt-private-send-4b7cca5493c5763292a613f6ed68eed834875351d2457b9acd65e6953ea227f1",
      workflowId: "",
      effectiveAt: "2026-12-07T17:05:28.940613Z",
      events: [
        {
          ExercisedEvent: {
            offset: 1180,
            nodeId: 0,
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              transceiverEmitterCid:
                "00d5ab90a84b30b3e7d5a9019fd7786ebd6a43e84a8c4a12df98af2e76688d2b4bca121220008557a7dd4183349350f5a2d375798fbf6c0dae2af654f6b91ebe680443c9e1",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              ledgerCid: null,
              recipientChain: "2",
              recipientAddress: {
                tag: "UniversalAddress",
                value:
                  "00000000000000000000000000000000000000000000000000000000000000aa",
              },
              rawAmount: "100000000.0000000000",
              nonce: "1791910588",
              consistencyLevel: "0",
              inputHoldingCids: [
                "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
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
                  "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              emitterId: "0",
              sequence: "2",
              nonce: "1791910588",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0091000000000000000000000000000000000000000000000000000000000000000224ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004f994e5454080000000005f5e100a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d31800000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1180,
            nodeId: 3,
            contractId:
              "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
              },
              inputHoldingCids: [
                "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
              ],
              outputs: [
                {
                  owner:
                    "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  amount: "1.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 6,
            exerciseResult: {
              outputCids: [
                "00bed184753d87faa76f5c020f052c1493b9d2d4354ba1025937fa1c497dc13035ca121220878bc96aa9e3c4c5c30d540b79e25cfabe3cab4b5366403358280a94dcb8bee5",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1180,
            nodeId: 5,
            contractId:
              "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            offset: 1180,
            nodeId: 6,
            contractId:
              "00bed184753d87faa76f5c020f052c1493b9d2d4354ba1025937fa1c497dc13035ca121220878bc96aa9e3c4c5c30d540b79e25cfabe3cab4b5366403358280a94dcb8bee5",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
              },
              owner:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:28.940613Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 1180,
            nodeId: 7,
            contractId:
              "00d5ab90a84b30b3e7d5a9019fd7786ebd6a43e84a8c4a12df98af2e76688d2b4bca121220008557a7dd4183349350f5a2d375798fbf6c0dae2af654f6b91ebe680443c9e1",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "1791910588",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff10f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0091000000000000000000000000000000000000000000000000000000000000000224ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004f994e5454080000000005f5e100a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d31800000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              payer:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              _1: "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                owner:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                emitterId: "0",
                sequence: "2",
                nonce: "1791910588",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0091000000000000000000000000000000000000000000000000000000000000000224ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004f994e5454080000000005f5e100a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d31800000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 1180,
            nodeId: 8,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 8,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1180,
            nodeId: 9,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1180,
            nodeId: 10,
            contractId:
              "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "b229011e53b76ffc0fcb24fa5cdaf0cc3947c0f46cf3214f4ba48320e16d0372",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:28.940613Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
      ],
      offset: 1180,
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      traceContext: {
        traceparent: "00-9346db57da14a94596bcd2c9cb9aeb22-83f7abb445349ace-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T17:05:28.954296Z",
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
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              transceiverEmitterCid:
                "00dd2a24a7eebaa9f3b5497c94ac854fdb6b5f2e0d80e54a141a9cd43248cb6202ca121220184971fadb9fa70a70f0a4d99331c53359b1d640358726183891c756cdb11c86",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              ledgerCid:
                "00f9aea9c955ee75ee333a6114224eb49b5be6b63f3c4bae15e20ed57c79dc5902ca12122009e8375009f4e438f62335075bca782e4b23019192069a66392bd7414437389d",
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
                "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "002fc4437944246dcc92defb05f492d8798e1e332c456c3bde96190019031fe55aca121220135b159d640f4b22b1d867dfa87922b9b3621499e8886d669b3f8ed07053fe63",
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
                  "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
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
        "ntt-private-send-827bedc09c3b237458a959d88347cd9cfa5c4988172e3fa1d53a74c511f5a433",
      actAs: [
        "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          createdEventBlob:
            "CgMyLjES0wwKRQD0fgZFpzU42UuWB1xi8K1ZZbi2c2i1YNV/EPoZSLjousoSEiBiSwcePlFQPyG/74h2B0I18OO0PC7d8kaA3qwB/kEZ6hIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YjYxYjA1MjM3MjVkMDAxYmM1MzlmZTFjYzk2OGQ3YzYyMWUzYWMxYjBkZTM4OTM4ZGY1MDEwMDM0YTUyMmJiYwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAyNWVjM2RiZDI1YjMzMTVmYjJhZjI1NWFlMDRlYjkwOWRlZWM3NzIyMzBiNTE4MGJhZTA2MTRhYmRiNDA1ODE1CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+AoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgn2ymm7ZF1LKY4DEsOH86hRmCscwkPloP945vUgqYokcQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00dd2a24a7eebaa9f3b5497c94ac854fdb6b5f2e0d80e54a141a9cd43248cb6202ca121220184971fadb9fa70a70f0a4d99331c53359b1d640358726183891c756cdb11c86",
          createdEventBlob:
            "CgMyLjESngUKRQDdKiSn7rqp87VJfJSshU/ba18uDYDlShQanNQySMtiAsoSEiAYSXH625+nCnDwpNmTMcUzWbHWQDWHJhg4kcdWzbEchhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAZDYwYWJiOTZlNjY4NGJlN2Y0YTEwZWFkZDJiOTIyZGMyZmQxNDUyOTZjMzlkYWRkZTllNDVhNzcwMmIxMWM4ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTmomcs6DmIGAEIqCiYKJAgBEiC7x/n+cXyjDuzo0H2CTAJJOnhTbbX3Ei7jJvO79JMx/RAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00f9aea9c955ee75ee333a6114224eb49b5be6b63f3c4bae15e20ed57c79dc5902ca12122009e8375009f4e438f62335075bca782e4b23019192069a66392bd7414437389d",
          createdEventBlob:
            "CgMyLjESqAUKRQD5rqnJVe517jM6YRQiTrSbW+a2PzxLrhXiDtV8edxZAsoSEiAJ6DdQCfTkOPYjNQdbynguSyMBkZIGmmY5K9dBRDc4nRIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgF298WwgjGtg2xXk/MFp+ag3dWuvHoQrDfphxhgDIdw4QHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "002fc4437944246dcc92defb05f492d8798e1e332c456c3bde96190019031fe55aca121220135b159d640f4b22b1d867dfa87922b9b3621499e8886d669b3f8ed07053fe63",
          createdEventBlob:
            "CgMyLjESvQUKRQAvxEN5RCRtzJLe+wX0kth5jh4zLEVsO96WGQAZAx/lWsoSEiATWxWdZA9LIrHYZ9+oeSK5s2IUmeiIbWabP47QcFP+YxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNipfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5vh/uOg5iBgBCKgomCiQIARIgR/Z8NBnaxzkECnEc5MQwnonWVaefX1s+KEDAByYUldIQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          createdEventBlob:
            "CgMyLjES0wwKRQD0fgZFpzU42UuWB1xi8K1ZZbi2c2i1YNV/EPoZSLjousoSEiBiSwcePlFQPyG/74h2B0I18OO0PC7d8kaA3qwB/kEZ6hIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YjYxYjA1MjM3MjVkMDAxYmM1MzlmZTFjYzk2OGQ3YzYyMWUzYWMxYjBkZTM4OTM4ZGY1MDEwMDM0YTUyMmJiYwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAyNWVjM2RiZDI1YjMzMTVmYjJhZjI1NWFlMDRlYjkwOWRlZWM3NzIyMzBiNTE4MGJhZTA2MTRhYmRiNDA1ODE1CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+AoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgn2ymm7ZF1LKY4DEsOH86hRmCscwkPloP945vUgqYokcQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-lock-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "25ec3dbd25b3315fb2af255ae04eb909deec772230b5180bae0614abdb405815",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00dd2a24a7eebaa9f3b5497c94ac854fdb6b5f2e0d80e54a141a9cd43248cb6202ca121220184971fadb9fa70a70f0a4d99331c53359b1d640358726183891c756cdb11c86",
          createdEventBlob:
            "CgMyLjESngUKRQDdKiSn7rqp87VJfJSshU/ba18uDYDlShQanNQySMtiAsoSEiAYSXH625+nCnDwpNmTMcUzWbHWQDWHJhg4kcdWzbEchhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAZDYwYWJiOTZlNjY4NGJlN2Y0YTEwZWFkZDJiOTIyZGMyZmQxNDUyOTZjMzlkYWRkZTllNDVhNzcwMmIxMWM4ZAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTmomcs6DmIGAEIqCiYKJAgBEiC7x/n+cXyjDuzo0H2CTAJJOnhTbbX3Ei7jJvO79JMx/RAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            emitterId: "1",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "d60abb96e6684be7f4a10eadd2b922dc2fd145296c39dadde9e45a7702b11c8d",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00f9aea9c955ee75ee333a6114224eb49b5be6b63f3c4bae15e20ed57c79dc5902ca12122009e8375009f4e438f62335075bca782e4b23019192069a66392bd7414437389d",
          createdEventBlob:
            "CgMyLjESqAUKRQD5rqnJVe517jM6YRQiTrSbW+a2PzxLrhXiDtV8edxZAsoSEiAJ6DdQCfTkOPYjNQdbynguSyMBkZIGmmY5K9dBRDc4nRIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgF298WwgjGtg2xXk/MFp+ag3dWuvHoQrDfphxhgDIdw4QHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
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
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
        {
          role: "custodian TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "002fc4437944246dcc92defb05f492d8798e1e332c456c3bde96190019031fe55aca121220135b159d640f4b22b1d867dfa87922b9b3621499e8886d669b3f8ed07053fe63",
          createdEventBlob:
            "CgMyLjESvQUKRQAvxEN5RCRtzJLe+wX0kth5jh4zLEVsO96WGQAZAx/lWsoSEiATWxWdZA9LIrHYZ9+oeSK5s2IUmeiIbWabP47QcFP+YxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIu4BausBCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNipfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5vh/uOg5iBgBCKgomCiQIARIgR/Z8NBnaxzkECnEc5MQwnonWVaefX1s+KEDAByYUldIQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            owner:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-lock-s6",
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
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              offset: 1173,
              nodeId: 1,
              contractId:
                "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:19.078936Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI8QsSBOTSFtU=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1180,
              nodeId: 6,
              contractId:
                "00bed184753d87faa76f5c020f052c1493b9d2d4354ba1025937fa1c497dc13035ca121220878bc96aa9e3c4c5c30d540b79e25cfabe3cab4b5366403358280a94dcb8bee5",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:28.940613Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI/QsSBOTSFtU=",
      },
    ],
    transaction: {
      updateId:
        "12203ce8a6e7fa974adae2fc45c59f80c052aab3b1eebb8f42e67f92dc890eafc6bd",
      commandId:
        "ntt-private-send-827bedc09c3b237458a959d88347cd9cfa5c4988172e3fa1d53a74c511f5a433",
      workflowId: "",
      effectiveAt: "2026-12-07T17:05:29.365278Z",
      events: [
        {
          ExercisedEvent: {
            offset: 1183,
            nodeId: 0,
            contractId:
              "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Transfer",
            choiceArgument: {
              user: "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              transceiverEmitterCid:
                "00dd2a24a7eebaa9f3b5497c94ac854fdb6b5f2e0d80e54a141a9cd43248cb6202ca121220184971fadb9fa70a70f0a4d99331c53359b1d640358726183891c756cdb11c86",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              ledgerCid:
                "00f9aea9c955ee75ee333a6114224eb49b5be6b63f3c4bae15e20ed57c79dc5902ca12122009e8375009f4e438f62335075bca782e4b23019192069a66392bd7414437389d",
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
                "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
              ],
              feeAllocation: null,
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "002fc4437944246dcc92defb05f492d8798e1e332c456c3bde96190019031fe55aca121220135b159d640f4b22b1d867dfa87922b9b3621499e8886d669b3f8ed07053fe63",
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
                  "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
              },
              expectedRecipientManagerAddress: {
                tag: "NttManagerAddress",
                value:
                  "000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              registrar:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              emitterId: "1",
              sequence: "2",
              nonce: "7",
              consistencyLevel: "0",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff102d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0091000000000000000000000000000000000000000000000000000000000000000224ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004f994e5454080000000008f0d18025ec3dbd25b3315fb2af255ae04eb909deec772230b5180bae0614abdb40581500000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
            },
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1183,
            nodeId: 4,
            contractId:
              "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              transfer: {
                sender:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                receiver:
                  "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                amount: "1.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-lock-s6",
                },
                requestedAt: "2026-12-07T17:05:29.365278Z",
                executeBefore: "2026-12-08T17:05:29.365278Z",
                inputHoldingCids: [
                  "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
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
                        "002fc4437944246dcc92defb05f492d8798e1e332c456c3bde96190019031fe55aca121220135b159d640f4b22b1d867dfa87922b9b3621499e8886d669b3f8ed07053fe63",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 9,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
                  ],
                },
              },
              senderChangeCids: [
                "00dec42aaa7cce63bb21734521b4a3bd7790921bec7da66b51ae59dd22cf12e59cca121220466e1542d57722626f5db57f53a8afa98fbdc94a80ff1a817a2dd1995910c792",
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
            offset: 1183,
            nodeId: 6,
            contractId:
              "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            offset: 1183,
            nodeId: 7,
            contractId:
              "00dec42aaa7cce63bb21734521b4a3bd7790921bec7da66b51ae59dd22cf12e59cca121220466e1542d57722626f5db57f53a8afa98fbdc94a80ff1a817a2dd1995910c792",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "98.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:29.365278Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 1183,
            nodeId: 8,
            contractId:
              "002fc4437944246dcc92defb05f492d8798e1e332c456c3bde96190019031fe55aca121220135b159d640f4b22b1d867dfa87922b9b3621499e8886d669b3f8ed07053fe63",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "1.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "sdk-lock-s6",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 9,
            exerciseResult:
              "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1183,
            nodeId: 9,
            contractId:
              "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "1.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:29.365278Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1183,
            nodeId: 11,
            contractId:
              "00f9aea9c955ee75ee333a6114224eb49b5be6b63f3c4bae15e20ed57c79dc5902ca12122009e8375009f4e438f62335075bca782e4b23019192069a66392bd7414437389d",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Credit",
            choiceArgument: {
              amount: "1.5000000000",
              newCustodyHoldingCids: [
                "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 12,
            exerciseResult:
              "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1183,
            nodeId: 12,
            contractId:
              "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
              },
              balance: "1.5000000000",
              custodyHoldingCids: [
                "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:29.365278Z",
            packageName: "ntt",
            representativePackageId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1183,
            nodeId: 13,
            contractId:
              "00dd2a24a7eebaa9f3b5497c94ac854fdb6b5f2e0d80e54a141a9cd43248cb6202ca121220184971fadb9fa70a70f0a4d99331c53359b1d640358726183891c756cdb11c86",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            interfaceId: null,
            choice: "PublishMessage",
            choiceArgument: {
              nonce: "7",
              payload: {
                tag: "MessagePayload",
                value:
                  "9945ff102d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0091000000000000000000000000000000000000000000000000000000000000000224ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004f994e5454080000000008f0d18025ec3dbd25b3315fb2af255ae04eb909deec772230b5180bae0614abdb40581500000000000000000000000000000000000000000000000000000000000000aa00020000",
              },
              consistencyLevel: "0",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              payer:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 16,
            exerciseResult: {
              _1: "004b8d3914509b725a8968aa2e095547ed1388b0a944b8b56d2c2a1e0a6cdbbf18ca121220223ff7f198bf9586fc66e5a788791a8f763d64d8cfa6b09d4331ee097a528091",
              _2: {
                registrar:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                owner:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                emitterId: "1",
                sequence: "2",
                nonce: "7",
                consistencyLevel: "0",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff102d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0091000000000000000000000000000000000000000000000000000000000000000224ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004f994e5454080000000008f0d18025ec3dbd25b3315fb2af255ae04eb909deec772230b5180bae0614abdb40581500000000000000000000000000000000000000000000000000000000000000aa00020000",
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
            offset: 1183,
            nodeId: 14,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 14,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1183,
            nodeId: 15,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "ChargeMessageFee",
            choiceArgument: {
              payer:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1183,
            nodeId: 16,
            contractId:
              "004b8d3914509b725a8968aa2e095547ed1388b0a944b8b56d2c2a1e0a6cdbbf18ca121220223ff7f198bf9586fc66e5a788791a8f763d64d8cfa6b09d4331ee097a528091",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              emitterId: "1",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "d60abb96e6684be7f4a10eadd2b922dc2fd145296c39dadde9e45a7702b11c8d",
              },
              sequence: "3",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:29.365278Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
      ],
      offset: 1183,
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      traceContext: {
        traceparent: "00-c8345193a282e448b8f709a54a5c5080-6453117d37d83be1-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T17:05:29.381868Z",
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
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              replayNodeCid:
                "00d02b0d774b15c46d8ed97ddbc221d5065e4698524e0cb66f079715a79d9e9e51ca1212208707a2023ae1c35d838938ae15078d3f0bc3306a1cd7b7db6e83db4dba2ac533",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "0100000000010008bd7d76346e0236d1861a78df5e0e84dd025e0dc24b47f83d247810508110fc44ea668bd9f8a1ee0e322f7a0c33de5e050133ecf842af3a3317244d9b87d29f006b16e752000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3b37e2b2c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3b37e2b200000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              depositPreapprovalCid:
                "009c3f37d0bd47b598f2812d902848a64666cb520e49b875b6cbd47a240b8e892cca12122097eace7eeebf97a91bf1d7596d0ce2fa6bb986071b38dac7ec53cf999963f17d",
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
        "ntt-private-redeem-646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
      actAs: [
        "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          createdEventBlob:
            "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00d02b0d774b15c46d8ed97ddbc221d5065e4698524e0cb66f079715a79d9e9e51ca1212208707a2023ae1c35d838938ae15078d3f0bc3306a1cd7b7db6e83db4dba2ac533",
          createdEventBlob:
            "CgMyLjES1QQKRQDQKw13SxXEbY7ZfdvCIdUGXkaYUk4Mtm8HlxWnnZ6eUcoSEiCHB6ICOuHDXYOJOK4VB40/C8MwahzXt9tug9tNuirFMxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDo2NGEzZDRhMWVmNDRkYWI4OWY0NGE3NmJkZThiNGM3NDFiMmEzOGE5MDU4MzVhMGRhOTkzNmExY2U0MjIzZDQ1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOYtNrDoOYgYAQioKJgokCAESIOgPMiDBEJ1bJeB8bTueRgK49Pe+8thQDwhPXZMBotVBEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "009c3f37d0bd47b598f2812d902848a64666cb520e49b875b6cbd47a240b8e892cca12122097eace7eeebf97a91bf1d7596d0ce2fa6bb986071b38dac7ec53cf999963f17d",
          createdEventBlob:
            "CgMyLjES4wUKRQCcPzfQvUe1mPKBLZAoSKZGZstSDkm4dbbL1HokC46JLMoSEiCX6s5+7r+XqRvx11ltDOL6a7mGBxs42sfsU8+ZmWPxfRIDbnR0Gm4KQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczYtMDVlOGIxMDc6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpRCk9CTXdvcm1ob2xlLW50dDplMGEyNzJmZmNmNTAxODljZmRlM2NlNTExZDVlMjJhMjI1ODA4Y2Q3ODMwZGQ4YmQ4YTZlNmUzMmQxNDQzZDMyKllTZGtVc2VyLXM2LTA1ZThiMTA3OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTnv5/g6DmIGAEIqCiYKJAgBEiBZBbmt+pHtdpArEfSaE9JeCDunvd0jXuE084A8auUqFBAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    flowUrl:
      "/v1/flows/mint?manager=f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4&digest=646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8&recipient=SdkUser-s6-05e8b107%3A%3A122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
    flow: {
      flow: "mint",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          createdEventBlob:
            "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "00d02b0d774b15c46d8ed97ddbc221d5065e4698524e0cb66f079715a79d9e9e51ca1212208707a2023ae1c35d838938ae15078d3f0bc3306a1cd7b7db6e83db4dba2ac533",
          createdEventBlob:
            "CgMyLjES1QQKRQDQKw13SxXEbY7ZfdvCIdUGXkaYUk4Mtm8HlxWnnZ6eUcoSEiCHB6ICOuHDXYOJOK4VB40/C8MwahzXt9tug9tNuirFMxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDo2NGEzZDRhMWVmNDRkYWI4OWY0NGE3NmJkZThiNGM3NDFiMmEzOGE5MDU4MzVhMGRhOTkzNmExY2U0MjIzZDQ1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOYtNrDoOYgYAQioKJgokCAESIOgPMiDBEJ1bJeB8bTueRgK49Pe+8thQDwhPXZMBotVBEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            namespace:
              "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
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
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Deposit:DepositPreapproval",
          contractId:
            "009c3f37d0bd47b598f2812d902848a64666cb520e49b875b6cbd47a240b8e892cca12122097eace7eeebf97a91bf1d7596d0ce2fa6bb986071b38dac7ec53cf999963f17d",
          createdEventBlob:
            "CgMyLjES4wUKRQCcPzfQvUe1mPKBLZAoSKZGZstSDkm4dbbL1HokC46JLMoSEiCX6s5+7r+XqRvx11ltDOL6a7mGBxs42sfsU8+ZmWPxfRIDbnR0Gm4KQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB0RlcG9zaXQaEkRlcG9zaXRQcmVhcHByb3ZhbCKrAmqoAgpdCls6WVNka1VzZXItczYtMDVlOGIxMDc6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCsYBCsMBasABCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpRCk9CTXdvcm1ob2xlLW50dDplMGEyNzJmZmNmNTAxODljZmRlM2NlNTExZDVlMjJhMjI1ODA4Y2Q3ODMwZGQ4YmQ4YTZlNmUzMmQxNDQzZDMyKllTZGtVc2VyLXM2LTA1ZThiMTA3OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTJnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTnv5/g6DmIGAEIqCiYKJAgBEiBZBbmt+pHtdpArEfSaE9JeCDunvd0jXuE084A8auUqFBAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            owner:
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
            },
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              offset: 1173,
              nodeId: 1,
              contractId:
                "00ef29a20cede7bf425157bbb6a6d21463a1e4e97bc02f9a1f01d94c7164168148ca1212202ccdbae47b90acec7518035149c76910e3d1d0c5382c9987cc5529271fb0d312",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:19.078936Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI8QsSBLrG+x8=",
      },
    ],
    transaction: {
      updateId:
        "1220734c0901ddb948ae9949f8a5e3a4bc8af56ff052ed7e6c3d84ee1ff7875685b8",
      commandId:
        "ntt-private-redeem-646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
      workflowId: "",
      effectiveAt: "2026-12-07T17:05:22.882508Z",
      events: [
        {
          ExercisedEvent: {
            offset: 1176,
            nodeId: 0,
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Mint",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              replayNodeCid:
                "00d02b0d774b15c46d8ed97ddbc221d5065e4698524e0cb66f079715a79d9e9e51ca1212208707a2023ae1c35d838938ae15078d3f0bc3306a1cd7b7db6e83db4dba2ac533",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "0100000000010008bd7d76346e0236d1861a78df5e0e84dd025e0dc24b47f83d247810508110fc44ea668bd9f8a1ee0e322f7a0c33de5e050133ecf842af3a3317244d9b87d29f006b16e752000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3b37e2b2c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3b37e2b200000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              depositPreapprovalCid:
                "009c3f37d0bd47b598f2812d902848a64666cb520e49b875b6cbd47a240b8e892cca12122097eace7eeebf97a91bf1d7596d0ce2fa6bb986071b38dac7ec53cf999963f17d",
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
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 10,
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
                  "24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de",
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
            offset: 1176,
            nodeId: 1,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 1,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1176,
            nodeId: 2,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeGuardianGovernanceVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "0100000000010008bd7d76346e0236d1861a78df5e0e84dd025e0dc24b47f83d247810508110fc44ea668bd9f8a1ee0e322f7a0c33de5e050133ecf842af3a3317244d9b87d29f006b16e752000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3b37e2b2c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3b37e2b200000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
              },
              namespace:
                "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
              replayNodeCid:
                "00d02b0d774b15c46d8ed97ddbc221d5065e4698524e0cb66f079715a79d9e9e51ca1212208707a2023ae1c35d838938ae15078d3f0bc3306a1cd7b7db6e83db4dba2ac533",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                        "08bd7d76346e0236d1861a78df5e0e84dd025e0dc24b47f83d247810508110fc",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "44ea668bd9f8a1ee0e322f7a0c33de5e050133ecf842af3a3317244d9b87d29f",
                    },
                    v: "0",
                  },
                ],
                timestamp: "1796663122",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "0006620e3b37e2b2",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3b37e2b200000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b16e752000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3b37e2b2c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3b37e2b200000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
                },
              },
              _2: "0006e399e1083e2a673fd67368645d027283bd845d8d79194f37fdf277e816b897ca1212207eb8f86cb46f73d13803766aa35a226f3a3e1ee761fef2532ea6c767423d6460",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1176,
            nodeId: 4,
            contractId:
              "00d02b0d774b15c46d8ed97ddbc221d5065e4698524e0cb66f079715a79d9e9e51ca1212208707a2023ae1c35d838938ae15078d3f0bc3306a1cd7b7db6e83db4dba2ac533",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            interfaceId: null,
            choice: "ConsumeGuardianGovernanceDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 5,
            exerciseResult:
              "0006e399e1083e2a673fd67368645d027283bd845d8d79194f37fdf277e816b897ca1212207eb8f86cb46f73d13803766aa35a226f3a3e1ee761fef2532ea6c767423d6460",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1176,
            nodeId: 5,
            contractId:
              "0006e399e1083e2a673fd67368645d027283bd845d8d79194f37fdf277e816b897ca1212207eb8f86cb46f73d13803766aa35a226f3a3e1ee761fef2532ea6c767423d6460",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              namespace:
                "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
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
                        "646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:22.882508Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1176,
            nodeId: 8,
            contractId:
              "009c3f37d0bd47b598f2812d902848a64666cb520e49b875b6cbd47a240b8e892cca12122097eace7eeebf97a91bf1d7596d0ce2fa6bb986071b38dac7ec53cf999963f17d",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Deposit:DepositPreapproval",
            interfaceId: null,
            choice: "Deposit",
            choiceArgument: {
              amount: "2.5000000000",
              factoryCid:
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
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
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {},
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1176,
            nodeId: 9,
            contractId:
              "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e:Splice.Api.Token.BurnMintV1:BurnMintFactory",
            choice: "BurnMintFactory_BurnMint",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
              },
              inputHoldingCids: [],
              outputs: [
                {
                  owner:
                    "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  amount: "2.5000000000",
                  context: {
                    values: {},
                  },
                },
              ],
              extraActors: [
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 10,
            exerciseResult: {
              outputCids: [
                "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
              ],
            },
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1176,
            nodeId: 10,
            contractId:
              "00f1fb692698f1b1fe42f880445bfa0eaa548fb3c566b115e1ead21add781986c3ca12122006be6730e5284ded8d68cff527c7efb1538938c621481ae232336806967e713f",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
              },
              owner:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "2.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:22.882508Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
      ],
      offset: 1176,
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      traceContext: {
        traceparent: "00-786dff9a0ccfc769e64d4dd3efe8d4ec-3af72983564e5d40-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T17:05:22.904560Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "0100000000010008bd7d76346e0236d1861a78df5e0e84dd025e0dc24b47f83d247810508110fc44ea668bd9f8a1ee0e322f7a0c33de5e050133ecf842af3a3317244d9b87d29f006b16e752000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3b37e2b2c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3b37e2b200000000000000000000000000000000000000000000000000000000000000ee004f994e545408000000000ee6b28000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
  },
  release: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              replayNodeCid:
                "009c3b6c76a178c58b2b12d588291fb17cb76c6960395c5133ea69b611076e4d32ca121220d4e019d393092454eaeb8f1e2e3c421e4a6e3ac7f67490a374b9ff59344b86c3",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001006062225c6543a8d6d87948e67870c78e0ae91019cb53541290fabba957f1239260695f0f275177dacf85617a5e20477fc5c17d359c86ed7f1077742c0ef3bd06016b16e759000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3ba17040c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ba1704000000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ledgerCid:
                "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00613fc6e899f20f331945114700b16869f8476d7fb50bd6b87d2b53fdff461726ca12122095b5f8c64aa1fad7092e2a6348cd4fec74151aa9c6a7000dc644398e4574b8bb",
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
        "ntt-private-redeem-e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1",
      actAs: [
        "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          createdEventBlob:
            "CgMyLjES0wwKRQD0fgZFpzU42UuWB1xi8K1ZZbi2c2i1YNV/EPoZSLjousoSEiBiSwcePlFQPyG/74h2B0I18OO0PC7d8kaA3qwB/kEZ6hIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YjYxYjA1MjM3MjVkMDAxYmM1MzlmZTFjYzk2OGQ3YzYyMWUzYWMxYjBkZTM4OTM4ZGY1MDEwMDM0YTUyMmJiYwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAyNWVjM2RiZDI1YjMzMTVmYjJhZjI1NWFlMDRlYjkwOWRlZWM3NzIyMzBiNTE4MGJhZTA2MTRhYmRiNDA1ODE1CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+AoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgn2ymm7ZF1LKY4DEsOH86hRmCscwkPloP945vUgqYokcQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "009c3b6c76a178c58b2b12d588291fb17cb76c6960395c5133ea69b611076e4d32ca121220d4e019d393092454eaeb8f1e2e3c421e4a6e3ac7f67490a374b9ff59344b86c3",
          createdEventBlob:
            "CgMyLjES1QQKRQCcO2x2oXjFiysS1YgpH7F8t2xpYDlcUTPqabYRB25NMsoSEiDU4BnTkwkkVOrrjx4uPEIeSm46x/Z0kKN0uf9ZNEuGwxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDpiNjFiMDUyMzcyNWQwMDFiYzUzOWZlMWNjOTY4ZDdjNjIxZTNhYzFiMGRlMzg5MzhkZjUwMTAwMzRhNTIyYmJjChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOdeixToOYgYAQioKJgokCAESIGr2RneLL+yujuolWmTwg/wLGEXYqkie/fvb5heTsSUSEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
          createdEventBlob:
            "CgMyLjES8QUKRQBQmyHgH2nkDWlkmkO0/6Hx+1XN+RA7fOx1jtnAX7Ra9soSEiAJKyCj06gsFBgsPrygtfaofrNnAW8oySIBGGXPfUSUghIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAIEAAPkVIJC66oCxbkYT02SQ8Jj/gCEJaLuAfItRkS9kyhISIBJgtTZqBNnOCwIVvSlmzShJyx562zi0jxYiQ7crMkZJKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOR5bmzsOYgYAQioKJgokCAESIGPNbfVNYPK8w5t8o0otCEiRCAmxYcTFsvKnr25Dq8puEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
          createdEventBlob:
            "CgMyLjESuAUKRQCBAAD5FSCQuuqAsW5GE9NkkPCY/4AhCWi7gHyLUZEvZMoSEiASYLU2agTZzgsCFb0pZs0oScseets4tI8WIkO3KzJGSRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoPCg1CC3Nkay1sb2NrLXM2CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOR5bmzsOYgYAQioKJgokCAESIHMdmSDk0hBg9xcg21dkbTzP9AbYT0gOgsHAEm+W5/kjEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00613fc6e899f20f331945114700b16869f8476d7fb50bd6b87d2b53fdff461726ca12122095b5f8c64aa1fad7092e2a6348cd4fec74151aa9c6a7000dc644398e4574b8bb",
          createdEventBlob:
            "CgMyLjESsQUKRQBhP8bomfIPMxlFEUcAsWhp+Edtf7UL1rh9K1P9/0YXJsoSEiCVtfjGSqH61wkuKmNIzU/sdBUaqcanAA3GRDmORXS4uxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNipZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE52WjzOg5iBgBCKgomCiQIARIg8ukb5JacDEaK1AmU7ygf29bsp25Y+fCfdhP3UR2gXMEQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    flowUrl:
      "/v1/flows/release?manager=2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a&digest=e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1&recipient=SdkUser-s6-05e8b107%3A%3A122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
    flow: {
      flow: "release",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          createdEventBlob:
            "CgMyLjES0wwKRQD0fgZFpzU42UuWB1xi8K1ZZbi2c2i1YNV/EPoZSLjousoSEiBiSwcePlFQPyG/74h2B0I18OO0PC7d8kaA3qwB/kEZ6hIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YjYxYjA1MjM3MjVkMDAxYmM1MzlmZTFjYzk2OGQ3YzYyMWUzYWMxYjBkZTM4OTM4ZGY1MDEwMDM0YTUyMmJiYwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAyNWVjM2RiZDI1YjMzMTVmYjJhZjI1NWFlMDRlYjkwOWRlZWM3NzIyMzBiNTE4MGJhZTA2MTRhYmRiNDA1ODE1CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+AoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgn2ymm7ZF1LKY4DEsOH86hRmCscwkPloP945vUgqYokcQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "1",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
            },
            transceiverEmitterId: "1",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-lock-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "25ec3dbd25b3315fb2af255ae04eb909deec772230b5180bae0614abdb405815",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "covering ReplayNode",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
          contractId:
            "009c3b6c76a178c58b2b12d588291fb17cb76c6960395c5133ea69b611076e4d32ca121220d4e019d393092454eaeb8f1e2e3c421e4a6e3ac7f67490a374b9ff59344b86c3",
          createdEventBlob:
            "CgMyLjES1QQKRQCcO2x2oXjFiysS1YgpH7F8t2xpYDlcUTPqabYRB25NMsoSEiDU4BnTkwkkVOrrjx4uPEIeSm46x/Z0kKN0uf9ZNEuGwxINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIuQBauEBCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDpiNjFiMDUyMzcyNWQwMDFiYzUzOWZlMWNjOTY4ZDdjNjIxZTNhYzFiMGRlMzg5MzhkZjUwMTAwMzRhNTIyYmJjChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACgoKCGoGCgQKAmIAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOdeixToOYgYAQioKJgokCAESIGr2RneLL+yujuolWmTwg/wLGEXYqkie/fvb5heTsSUSEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            namespace:
              "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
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
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
          createdEventBlob:
            "CgMyLjES8QUKRQBQmyHgH2nkDWlkmkO0/6Hx+1XN+RA7fOx1jtnAX7Ra9soSEiAJKyCj06gsFBgsPrygtfaofrNnAW8oySIBGGXPfUSUghIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIpsDapgDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKEAoOMgwxLjUwMDAwMDAwMDAKTQpLWkkKR0pFAIEAAPkVIJC66oCxbkYT02SQ8Jj/gCEJaLuAfItRkS9kyhISIBJgtTZqBNnOCwIVvSlmzShJyx562zi0jxYiQ7crMkZJKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOR5bmzsOYgYAQioKJgokCAESIGPNbfVNYPK8w5t8o0otCEiRCAmxYcTFsvKnr25Dq8puEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
            },
            balance: "1.5000000000",
            custodyHoldingCids: [
              "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
            ],
          },
        },
        {
          role: "tracked custody Holding 0",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
          contractId:
            "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
          createdEventBlob:
            "CgMyLjESuAUKRQCBAAD5FSCQuuqAsW5GE9NkkPCY/4AhCWi7gHyLUZEvZMoSEiASYLU2agTZzgsCFb0pZs0oScseets4tI8WIkO3KzJGSRINdG9rZW4tY2lwMDA1NhpeCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIEQ29pbhoEQ29pbiKAAmr9AQqDAQqAAWp+CmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoPCg1CC3Nkay1sb2NrLXM2CmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKEAoOMgwxLjUwMDAwMDAwMDAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOR5bmzsOYgYAQioKJgokCAESIHMdmSDk0hBg9xcg21dkbTzP9AbYT0gOgsHAEm+W5/kjEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-lock-s6",
            },
            owner:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            amount: "1.5000000000",
          },
        },
        {
          role: "committed TransferFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
        {
          role: "recipient TransferPreapproval",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
          contractId:
            "00613fc6e899f20f331945114700b16869f8476d7fb50bd6b87d2b53fdff461726ca12122095b5f8c64aa1fad7092e2a6348cd4fec74151aa9c6a7000dc644398e4574b8bb",
          createdEventBlob:
            "CgMyLjESsQUKRQBhP8bomfIPMxlFEUcAsWhp+Edtf7UL1rh9K1P9/0YXJsoSEiCVtfjGSqH61wkuKmNIzU/sdBUaqcanAA3GRDmORXS4uxINdG9rZW4tY2lwMDA1Nhp1CkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhIMQ29pblRyYW5zZmVyGhNUcmFuc2ZlclByZWFwcHJvdmFsIugBauUBCl0KWzpZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNipZU2RrVXNlci1zNi0wNWU4YjEwNzo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEyZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE52WjzOg5iBgBCKgomCiQIARIg8ukb5JacDEaK1AmU7ygf29bsp25Y+fCfdhP3UR2gXMEQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            owner:
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-lock-s6",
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
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              offset: 1180,
              nodeId: 6,
              contractId:
                "00bed184753d87faa76f5c020f052c1493b9d2d4354ba1025937fa1c497dc13035ca121220878bc96aa9e3c4c5c30d540b79e25cfabe3cab4b5366403358280a94dcb8bee5",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:28.940613Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI/QsSBObHFiM=",
      },
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1183,
              nodeId: 7,
              contractId:
                "00dec42aaa7cce63bb21734521b4a3bd7790921bec7da66b51ae59dd22cf12e59cca121220466e1542d57722626f5db57f53a8afa98fbdc94a80ff1a817a2dd1995910c792",
              templateId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-lock-s6",
                },
                owner:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                      "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                    instrumentId: {
                      admin:
                        "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                      id: "sdk-lock-s6",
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
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:29.365278Z",
              packageName: "token-cip0056",
              representativePackageId:
                "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMIhQwSBObHFiM=",
      },
    ],
    transaction: {
      updateId:
        "1220f4e739c17b19cb89c45959b357ba985e1295539bf06cd91c00802c5fcbc16e58",
      commandId:
        "ntt-private-redeem-e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1",
      workflowId: "",
      effectiveAt: "2026-12-07T17:05:35.336396Z",
      events: [
        {
          ExercisedEvent: {
            offset: 1186,
            nodeId: 0,
            contractId:
              "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            interfaceId: null,
            choice: "Release",
            choiceArgument: {
              executor:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              replayNodeCid:
                "009c3b6c76a178c58b2b12d588291fb17cb76c6960395c5133ea69b611076e4d32ca121220d4e019d393092454eaeb8f1e2e3c421e4a6e3ac7f67490a374b9ff59344b86c3",
              vaaBytes: {
                tag: "EncodedVaa",
                value:
                  "010000000001006062225c6543a8d6d87948e67870c78e0ae91019cb53541290fabba957f1239260695f0f275177dacf85617a5e20477fc5c17d359c86ed7f1077742c0ef3bd06016b16e759000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3ba17040c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ba1704000000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
              },
              recipient:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ledgerCid:
                "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
              extraArgs: {
                context: {
                  values: {
                    "token-cip0056.transferPreapprovalCid": {
                      tag: "AV_ContractId",
                      value:
                        "00613fc6e899f20f331945114700b16869f8476d7fb50bd6b87d2b53fdff461726ca12122095b5f8c64aa1fad7092e2a6348cd4fec74151aa9c6a7000dc644398e4574b8bb",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 18,
            exerciseResult: {
              _1: "002aa5207d1b2ce74ba11290bc439db157467a2213ccd05ae6b4d6be290645e578ca121220ca8e7c5c19e4c5b450265cd2b89dcb35cf676c3752fed2e8cdd6238b7a0129f6",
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
                    "24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de",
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
            offset: 1186,
            nodeId: 2,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "GetGuardianGovernance",
            choiceArgument: {
              reader:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
            actingParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 2,
            exerciseResult:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1186,
            nodeId: 3,
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            interfaceId: null,
            choice: "VerifyAndConsumeGuardianGovernanceVAA",
            choiceArgument: {
              encodedVAA: {
                tag: "EncodedVaa",
                value:
                  "010000000001006062225c6543a8d6d87948e67870c78e0ae91019cb53541290fabba957f1239260695f0f275177dacf85617a5e20477fc5c17d359c86ed7f1077742c0ef3bd06016b16e759000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3ba17040c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ba1704000000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
              },
              namespace:
                "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
              replayNodeCid:
                "009c3b6c76a178c58b2b12d588291fb17cb76c6960395c5133ea69b611076e4d32ca121220d4e019d393092454eaeb8f1e2e3c421e4a6e3ac7f67490a374b9ff59344b86c3",
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 7,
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
                        "6062225c6543a8d6d87948e67870c78e0ae91019cb53541290fabba957f12392",
                    },
                    s: {
                      tag: "EcdsaSignatureS",
                      value:
                        "60695f0f275177dacf85617a5e20477fc5c17d359c86ed7f1077742c0ef3bd06",
                    },
                    v: "1",
                  },
                ],
                timestamp: "1796663129",
                nonce: "0",
                emitterChain: "2",
                emitterAddress: {
                  tag: "EmitterAddress",
                  value:
                    "000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f",
                },
                sequence: {
                  tag: "VaaSequence",
                  value: "0006620e3ba17040",
                },
                consistencyLevel: "200",
                payload: {
                  tag: "MessagePayload",
                  value:
                    "9945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ba1704000000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
                },
                body: {
                  tag: "HexBytes",
                  value:
                    "6b16e759000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3ba17040c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ba1704000000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
                },
                hash: {
                  tag: "VaaDigest",
                  value:
                    "e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1",
                },
              },
              _2: "004dd1a198fd081a4bf5456a23d2768fb1e4ed4f0fe83ae790e66f15dfdeb64a67ca121220e09d2bd982cafa7f429e06daaf744e48aef0c1a883940463e07a3c4121ebcc5d",
            },
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1186,
            nodeId: 5,
            contractId:
              "009c3b6c76a178c58b2b12d588291fb17cb76c6960395c5133ea69b611076e4d32ca121220d4e019d393092454eaeb8f1e2e3c421e4a6e3ac7f67490a374b9ff59344b86c3",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            interfaceId: null,
            choice: "ConsumeGuardianGovernanceDigest",
            choiceArgument: {
              digest: {
                tag: "VaaDigest",
                value:
                  "e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 6,
            exerciseResult:
              "004dd1a198fd081a4bf5456a23d2768fb1e4ed4f0fe83ae790e66f15dfdeb64a67ca121220e09d2bd982cafa7f429e06daaf744e48aef0c1a883940463e07a3c4121ebcc5d",
            packageName: "wormhole-core",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1186,
            nodeId: 6,
            contractId:
              "004dd1a198fd081a4bf5456a23d2768fb1e4ed4f0fe83ae790e66f15dfdeb64a67ca121220e09d2bd982cafa7f429e06daaf744e48aef0c1a883940463e07a3c4121ebcc5d",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              namespace:
                "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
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
                        "e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1",
                    },
                    {},
                  ],
                ],
              },
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:35.336396Z",
            packageName: "wormhole-core",
            representativePackageId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1186,
            nodeId: 10,
            contractId:
              "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
            interfaceId:
              "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281:Splice.Api.Token.TransferInstructionV1:TransferFactory",
            choice: "TransferFactory_Transfer",
            choiceArgument: {
              expectedAdmin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              transfer: {
                sender:
                  "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                receiver:
                  "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                amount: "0.5000000000",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-lock-s6",
                },
                requestedAt: "2026-12-07T17:05:35.336396Z",
                executeBefore: "2026-12-08T17:05:35.336396Z",
                inputHoldingCids: [
                  "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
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
                        "00613fc6e899f20f331945114700b16869f8476d7fb50bd6b87d2b53fdff461726ca12122095b5f8c64aa1fad7092e2a6348cd4fec74151aa9c6a7000dc644398e4574b8bb",
                    },
                  },
                },
                meta: {
                  values: {},
                },
              },
            },
            actingParties: [
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 15,
            exerciseResult: {
              output: {
                tag: "TransferInstructionResult_Completed",
                value: {
                  receiverHoldingCids: [
                    "00d025ba827658b2bf50679265c5f4418b2265d8d8a499b5ca76c1afd75b76e6cdca121220be6b701635044ea34e276d8fe40961d1c6b18910f6905aeb5cc4e8606c081886",
                  ],
                },
              },
              senderChangeCids: [
                "003674f529762b024c48a26a381ecc10e221e8a445ce26f7331ab61d2df0cb5b75ca121220bdaea85dc85ee902f112b7075e645117fcd4b9acda10c50de00219d7cb0525bb",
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
            offset: 1186,
            nodeId: 12,
            contractId:
              "00810000f9152090baea80b16e4613d36490f098ff80210968bb807c8b51912f64ca1212201260b5366a04d9ce0b0215bd2966cd2849cb1e7adb38b48f162243b72b324649",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            interfaceId:
              "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b:Splice.Api.Token.HoldingV1:Holding",
            choice: "Archive",
            choiceArgument: {},
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 12,
            exerciseResult: {},
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1186,
            nodeId: 13,
            contractId:
              "003674f529762b024c48a26a381ecc10e221e8a445ce26f7331ab61d2df0cb5b75ca121220bdaea85dc85ee902f112b7075e645117fcd4b9acda10c50de00219d7cb0525bb",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "1.0000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:35.336396Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: false,
          },
        },
        {
          ExercisedEvent: {
            offset: 1186,
            nodeId: 14,
            contractId:
              "00613fc6e899f20f331945114700b16869f8476d7fb50bd6b87d2b53fdff461726ca12122095b5f8c64aa1fad7092e2a6348cd4fec74151aa9c6a7000dc644398e4574b8bb",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinTransfer:TransferPreapproval",
            interfaceId: null,
            choice: "TransferPreapproval_Receive",
            choiceArgument: {
              receiver:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "0.5000000000",
              expectedInstrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "sdk-lock-s6",
              },
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: false,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 15,
            exerciseResult:
              "00d025ba827658b2bf50679265c5f4418b2265d8d8a499b5ca76c1afd75b76e6cdca121220be6b701635044ea34e276d8fe40961d1c6b18910f6905aeb5cc4e8606c081886",
            packageName: "token-cip0056",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1186,
            nodeId: 15,
            contractId:
              "00d025ba827658b2bf50679265c5f4418b2265d8d8a499b5ca76c1afd75b76e6cdca121220be6b701635044ea34e276d8fe40961d1c6b18910f6905aeb5cc4e8606c081886",
            templateId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.Coin:Coin",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "sdk-lock-s6",
              },
              owner:
                "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              amount: "0.5000000000",
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:35.336396Z",
            packageName: "token-cip0056",
            representativePackageId:
              "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474",
            acsDelta: true,
          },
        },
        {
          ExercisedEvent: {
            offset: 1186,
            nodeId: 17,
            contractId:
              "00509b21e01f69e40d69649a43b4ffa1f1fb55cdf9103b7cec758ed9c05fb45af6ca121220092b20a3d3a82c14182c3ebca0b5f6a87eb367016f28c922011865cf7d449482",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
            interfaceId: null,
            choice: "Debit",
            choiceArgument: {
              amount: "0.5000000000",
              newCustodyHoldingCids: [
                "003674f529762b024c48a26a381ecc10e221e8a445ce26f7331ab61d2df0cb5b75ca121220bdaea85dc85ee902f112b7075e645117fcd4b9acda10c50de00219d7cb0525bb",
              ],
            },
            actingParties: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            consuming: true,
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            lastDescendantNodeId: 18,
            exerciseResult:
              "002aa5207d1b2ce74ba11290bc439db157467a2213ccd05ae6b4d6be290645e578ca121220ca8e7c5c19e4c5b450265cd2b89dcb35cf676c3752fed2e8cdd6238b7a0129f6",
            packageName: "ntt",
            implementedInterfaces: [],
            acsDelta: false,
          },
        },
        {
          CreatedEvent: {
            offset: 1186,
            nodeId: 18,
            contractId:
              "002aa5207d1b2ce74ba11290bc439db157467a2213ccd05ae6b4d6be290645e578ca121220ca8e7c5c19e4c5b450265cd2b89dcb35cf676c3752fed2e8cdd6238b7a0129f6",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
            contractKey: null,
            contractKeyHash: "",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
              },
              balance: "1.0000000000",
              custodyHoldingCids: [
                "003674f529762b024c48a26a381ecc10e221e8a445ce26f7331ab61d2df0cb5b75ca121220bdaea85dc85ee902f112b7075e645117fcd4b9acda10c50de00219d7cb0525bb",
              ],
            },
            createdEventBlob: "",
            interfaceViews: [],
            witnessParties: [
              "SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            signatories: [
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            ],
            observers: [],
            createdAt: "2026-12-07T17:05:35.336396Z",
            packageName: "ntt",
            representativePackageId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
            acsDelta: false,
          },
        },
      ],
      offset: 1186,
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      traceContext: {
        traceparent: "00-c518d85eb9fd62365ff6258034806054-88c32af6a995acf5-03",
        tracestate: null,
      },
      recordTime: "2026-12-07T17:05:35.359660Z",
      externalTransactionHash: null,
      paidTrafficCost: 0,
      transactionHash: null,
    },
    vaa: "010000000001006062225c6543a8d6d87948e67870c78e0ae91019cb53541290fabba957f1239260695f0f275177dacf85617a5e20477fc5c17d359c86ed7f1077742c0ef3bd06016b16e759000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3ba17040c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ba1704000000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000002faf08000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
  },
  releaseMissingPreapproval: {
    flow: "release",
    disclosures: [
      {
        role: "NttManager",
        templateId:
          "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
        contractId:
          "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
        createdEventBlob:
          "CgMyLjES0wwKRQD0fgZFpzU42UuWB1xi8K1ZZbi2c2i1YNV/EPoZSLjousoSEiBiSwcePlFQPyG/74h2B0I18OO0PC7d8kaA3qwB/kEZ6hIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIinQlqmgkKSApGQkRudHQ6YjYxYjA1MjM3MjVkMDAxYmM1MzlmZTFjYzk2OGQ3YzYyMWUzYWMxYjBkZTM4OTM4ZGY1MDEwMDM0YTUyMmJiYwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoFCgMYlgEKBAoCGAIKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKBAoCGAIKgwEKgAFqfgprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKDwoNQgtzZGstbG9jay1zNgoQCg56DAoKTG9ja1VubG9jawoECgIYFApaClhyVgoQVW5pdmVyc2FsQWRkcmVzcxJCQkAyNWVjM2RiZDI1YjMzMTVmYjJhZjI1NWFlMDRlYjkwOWRlZWM3NzIyMzBiNTE4MGJhZTA2MTRhYmRiNDA1ODE1CtABCs0BYsoBCscBCgIYBBLAAWq9AQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYjFmZjVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgpYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzJhYTVlOGIyYzFmM2E2ZDBhOWIxYzJkM2U0ZjVhNmI3YzhkOWUwZgoECgIYJAphCl9yXQoSVHJhbnNmZXJGYWN0b3J5Q2lkEkdKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+AoECgIQAAoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE54L3QOg5iBgBCKgomCiQIARIgn2ymm7ZF1LKY4DEsOH86hRmCscwkPloP945vUgqYokcQHg==",
        synchronizerId:
          "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        createArgument: {
          namespace:
            "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          nttCustody:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          chainId: "75",
          managerId: "1",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          },
          transceiverEmitterId: "1",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          tokenConfig: "LockUnlock",
          tokenDecimals: "10",
          tokenAddress: {
            tag: "UniversalAddress",
            value:
              "25ec3dbd25b3315fb2af255ae04eb909deec772230b5180bae0614abdb405815",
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
              "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          },
          paused: false,
          configEpoch: "2",
        },
      },
      {
        role: "CoreState",
        templateId:
          "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
        contractId:
          "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
        createdEventBlob:
          "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
        synchronizerId:
          "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "UNUSED",
          },
          feeRecipient:
            "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          genesisGuardianSetIndex: "0",
        },
      },
      {
        role: "covering ReplayNode",
        templateId:
          "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
        contractId:
          "00430d0eccbfdcfa837e775cd8678c96b021b5969624d9cf017923800fbdb40792ca121220fea5bd3794dfe48a22cf0955cf566db9cb72bf2655b3fbdd0736d3971bc48013",
        createdEventBlob:
          "CgMyLjESnwYKRQBDDQ7Mv9z6g353XNhnjJawIbWWliTZzwF5I4APvbQHksoSEiD+pb03lN/kiiLPCVXPVm25y3K/JlWz+90HNtOXG8SAExINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIq4DaqsDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDpiNjFiMDUyMzcyNWQwMDFiYzUzOWZlMWNjOTY4ZDdjNjIxZTNhYzFiMGRlMzg5MzhkZjUwMTAwMzRhNTIyYmJjChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACtMBCtABas0BCsoBCscBYsQBCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJAOWM4YmQ0ZGM0OWFkOWVhODI4MDhkZTgwODA0NDYzN2ZlMGJjZTE5NDIyYmY4YzExZGFkOTZmZTNlMjJiZGU3NRICCgAKYApaclgKEkRpZ2VzdE5pYmJsZVN1ZmZpeBJCQkBlNmZkZTk0NjUwN2MyMmI3MDIyMGE1ODQ4Yzk5MDY3NThmZjAyZTk0YjBjYzMyZTQ3ODhmNDFmNGM4NDYyYWQxEgIKACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTmrzaY8DmIGAEIqCiYKJAgBEiCSUjH4X8mSgbgXXzIA/yKFmubI5Nmm2APafbpA9YQ7phAe",
        synchronizerId:
          "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          namespace:
            "ntt:b61b0523725d001bc539fe1cc968d7c621e3ac1b0de38938df5010034a522bbc",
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
                    "9c8bd4dc49ad9ea82808de808044637fe0bce19422bf8c11dad96fe3e22bde75",
                },
                {},
              ],
              [
                {
                  tag: "DigestNibbleSuffix",
                  value:
                    "e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1",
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
          "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
        contractId:
          "00e7d545ae521a2980ef9d4571e2a3425b42496e778df322b712d9047936c32a91ca121220970bc857d42aa6c45594596361e5165637a7f9f4961a99554d99dcd18542c9c0",
        createdEventBlob:
          "CgMyLjESqAUKRQDn1UWuUhopgO+dRXHio0JbQklud43zIrcS2QR5NsMqkcoSEiCXC8hX1CqmxFWUWWNh5RZWN6f59JYamVVNmdzRhULJwBIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyItICas8CCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDJkNmVlNjhkZmNiOTUxYTM1MmU4MThlYzY5OTYwMzAwNjkwZGUyMjVjZDNlNTNjNGNhNzZiZjM3NWViZjI3NWEKEAoOMgwwLjAwMDAwMDAwMDAKBAoCWgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5q82mPA5iBgBCKgomCiQIARIgwj+rwLrvLw5KMjubq3juMuIxccr9yEqGL5CGFUOmBSkQHg==",
        synchronizerId:
          "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        createArgument: {
          guardianGovernance:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          managerAddress: {
            tag: "NttManagerAddress",
            value:
              "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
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
          "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
        createdEventBlob:
          "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
        synchronizerId:
          "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        createArgument: {
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
      "disclosure-service: no DepositPreapproval found for recipient SdkOther-s6-2d0cd0f1::122052e204... and this deployment's instrument",
    requestId: "6a2415c0ff2e258a9b205a68180058dc",
  },
  staleRejection: {
    status: 404,
    body: {
      code: "CONTRACT_NOT_FOUND",
      cause:
        "Contract could not be found with id 0008273e6a7baba33eaf77dc936e3bf3b27dc73e4d32a733095aca92fabb581b74ca121220e1d9995d7eb78f7e5df31535181eb124a012dae066117180631c88523f745e89",
      correlationId: "cd7e9de5-b98a-4c77-8b3d-d836cdfb739a",
      traceId: "a6c0c5ad6e436841815491ef51c5ae71",
      context: {
        participant: "'sandbox'",
        category: "11",
        tid: "a6c0c5ad6e436841815491ef51c5ae71",
        definite_answer: "false",
        commands:
          "{readAs: [], deduplicationPeriod: {duration: 'PT168H'}, submittedAt: '2026-12-07T17:05:59.163593Z', submissionId: 'cd7e9de5-b98a-4c77-8b3d-d836cdfb739a', actAs: ['SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a'], commandId: 'ntt-private-send-a311df40bf5a85dc09d69b18cc38cc4f8451c8f9b2af5991c51171af913470ad', userId: 'ntt-sdk-test', workflowId: }",
      },
      resources: [
        [
          "CONTRACT_ID",
          "0008273e6a7baba33eaf77dc936e3bf3b27dc73e4d32a733095aca92fabb581b74ca121220e1d9995d7eb78f7e5df31535181eb124a012dae066117180631c88523f745e89",
        ],
      ],
      errorCategory: 11,
      grpcCodeValue: 5,
      retryInfo: null,
      definiteAnswer: null,
    },
  },
  mintDuplicateError:
    '{"code":"DUPLICATE_COMMAND","cause":"Command submission already exists.","correlationId":null,"traceId":"62f196f56ac0cc263ccdabb250f9f0b3","context":{"participant":"sandbox","changeId":"ChangeId(ntt-sdk-test,ntt-private-redeem-646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8,Set(SdkUser-s6-05e8b107::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a))","completion_offset":"1176","accepted":"true","psid":"synchronizer-1::12209a692e80...::37-0","category":"10","tid":"62f196f56ac0cc263ccdabb250f9f0b3","definite_answer":"true","existingSubmissionId":"Some(f88f2d8b-9652-4661-9998-556464342a01)"},"resources":[],"errorCategory":10,"grpcCodeValue":6,"retryInfo":null,"definiteAnswer":null}',
  mintReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"a6561995-c57b-48db-846d-3feacc3a4ee8","traceId":"b7fe0d8e66a4e7d15cd319ca8624fbe4","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 0006e399e1 (#4)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00f266aa41 (#2)\\n    in choice c6964fe3:Wormhole.Ntt.Manager:NttManager:Mint on contract 0076079ce0 (#0)\\n    in exercise command c6964fe3:Wormhole.Ntt.Manager:NttManager:Mint on contract 0076079ce0.\\n","category":"9","tid":"b7fe0d8e66a4e7d15cd319ca8624fbe4","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-07T17:05:28.896130Z\', submissionId: \'a6561995-c57b-48db-846d-3feacc3a4ee8\', actAs: [\'SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a\'], commandId: \'ntt-private-redeem-646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseReplayError:
    '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"215b5c5a-1a5d-4a2a-b148-ed9a3e1ae59b","traceId":"a5529d9a305b8be9f28669c0fe4aad42","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 004dd1a198 (#5)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00f266aa41 (#3)\\n    in choice c6964fe3:Wormhole.Ntt.Manager:NttManager:Release on contract 00f47e0645 (#0)\\n    in exercise command c6964fe3:Wormhole.Ntt.Manager:NttManager:Release on contract 00f47e0645.\\n","category":"9","tid":"a5529d9a305b8be9f28669c0fe4aad42","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-07T17:05:41.335025Z\', submissionId: \'215b5c5a-1a5d-4a2a-b148-ed9a3e1ae59b\', actAs: [\'SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a\'], commandId: \'ntt-private-redeem-e6fde946507c22b70220a5848c9906758ff02e94b0cc32e4788f41f4c8462ad1\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  releaseBelowLedger: {
    vaa: "01000000000100a0fdc42e05c486cf29bf76b2250b948860957683c7aeb00e5f9f30c67b0ee85723ecc58eb1c77e13da8f85c096ab936d78b0b971b232ac60874dcdfd39b8b725006b16e76a000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3ca69fa6c89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a00910000000000000000000000000000000000000000000000000006620e3ca69fa600000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
    replayError:
      '{"code":"DAML_FAILURE","cause":"Interpretation error: Error: User failure: UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed (error category 9): digest already consumed","correlationId":"a807ec59-f92b-4c3b-9323-5f322fc1352d","traceId":"8f1cb42353a643e905eadc604e2de393","context":{"participant":"\'sandbox\'","error_id":"UNHANDLED_EXCEPTION/DA.Exception.AssertionFailed:AssertionFailed","exercise_trace":"    in choice 1c9e2ffa:Wormhole.Core.Replay:GuardianGovernanceReplayNode:ConsumeGuardianGovernanceDigest on contract 00430d0ecc (#5)\\n    in choice 1c9e2ffa:Wormhole.Core.State:CoreState:VerifyAndConsumeGuardianGovernanceVAA on contract 00f266aa41 (#3)\\n    in choice c6964fe3:Wormhole.Ntt.Manager:NttManager:Release on contract 00f47e0645 (#0)\\n    in exercise command c6964fe3:Wormhole.Ntt.Manager:NttManager:Release on contract 00f47e0645.\\n","category":"9","tid":"8f1cb42353a643e905eadc604e2de393","definite_answer":"false","commands":"{readAs: [], deduplicationPeriod: {duration: \'PT168H\'}, submittedAt: \'2026-12-07T17:05:52.821162Z\', submissionId: \'a807ec59-f92b-4c3b-9323-5f322fc1352d\', actAs: [\'SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a\'], commandId: \'ntt-private-redeem-9c8bd4dc49ad9ea82808de808044637fe0bce19422bf8c11dad96fe3e22bde75\', userId: \'ntt-sdk-test\', workflowId: }"},"resources":[],"errorCategory":9,"grpcCodeValue":9,"retryInfo":null,"definiteAnswer":null}',
  },
  executed: {
    vaa: "01000000000100906bb0c6fea0db1cc045401cb6de716567b81edb7d8eb01af9d6904bbac7595f13e600e31b3d4ebe8dcd94392a384e6bcf7a5763b2cdfcbb988d0927e092ddfb016b16e77d000000000002000000000000000000000000c2aa5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0f0006620e3dbc0a3bc89945ff10000000000000000000000000b1ff5e8b2c1f3a6d0a9b1c2d3e4f5a6b7c8d9e0ff46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a400910000000000000000000000000000000000000000000000000006620e3dbc0a3b00000000000000000000000000000000000000000000000000000000000000ee004f994e5454080000000005f5e10000000000000000000000000000000000000000000000000000000000000000dd24ddc99eada98e93cdea98e8db5cc5dd5db2c748a1174775c0c5c45263d8a1de004b0000",
    before: {
      flowUrl:
        "/v1/flows/set-peer?manager=f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4&digest=f47da3b1142c915c33934227568188c387244730268504a607957aa6418e97d9",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            createdEventBlob:
              "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              namespace:
                "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
              admin:
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              nttCustody:
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              reserveCustodian:
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                  "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            createdEventBlob:
              "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                  "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractId:
              "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
            createdEventBlob:
              "CgMyLjESngUKRQDxDqK4o1MkBfO50CubCzmKRqR7bEYohBQgJ4oryNiD1MoSEiDqfMINc/dv0Obkic7hqLBRbHNvzKamhRyZhq6E52VzlhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjIyOTAxMWU1M2I3NmZmYzBmY2IyNGZhNWNkYWYwY2MzOTQ3YzBmNDZjZjMyMTRmNGJhNDgzMjBlMTZkMDM3MgoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTlF4JQ7DmIGAEIqCiYKJAgBEiDigVm92ykCLoSSu5LZ9Ma3bCgrPBbgAe2Ozl3O5HojpRAe",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "b229011e53b76ffc0fcb24fa5cdaf0cc3947c0f46cf3214f4ba48320e16d0372",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractId:
              "0006e399e1083e2a673fd67368645d027283bd845d8d79194f37fdf277e816b897ca1212207eb8f86cb46f73d13803766aa35a226f3a3e1ee761fef2532ea6c767423d6460",
            createdEventBlob:
              "CgMyLjEStwUKRQAG45nhCD4qZz/Wc2hkXQJyg72EXY15GU83/fJ36Ba4l8oSEiB+uPhstG9z0TgDdmqjWiJvOj4e52H+8lMupsdnQj1kYBINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIsYCasMCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDo2NGEzZDRhMWVmNDRkYWI4OWY0NGE3NmJkZThiNGM3NDFiMmEzOGE5MDU4MzVhMGRhOTkzNmExY2U0MjIzZDQ1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACmwKampoCmYKZGJiCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJANjQ2NTk5YTMxMzE0ZTI3MGZjZmYzYmU2ODI1ZDliYjZlZTEwOGJjMjYxZTc4YWE0N2Q2MmFlMzIyMTg1OGRjOBICCgAqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5zG84Ow5iBgBCKgomCiQIARIg2nR+rYw6vzRKrmhoGudaTPowbtrIvfZq8b1323P0CMgQHg==",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              namespace:
                "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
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
                        "646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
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
        "/v1/flows/set-peer?manager=f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4&digest=f47da3b1142c915c33934227568188c387244730268504a607957aa6418e97d9",
      flow: {
        flow: "set-peer",
        disclosures: [
          {
            role: "NttManager",
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            createdEventBlob:
              "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              namespace:
                "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
              admin:
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              nttCustody:
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              reserveCustodian:
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              chainId: "75",
              managerId: "0",
              managerAddress: {
                tag: "NttManagerAddress",
                value:
                  "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
              },
              transceiverEmitterId: "0",
              instrumentId: {
                admin:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
              },
              tokenConfig: "BurnMint",
              tokenDecimals: "8",
              tokenAddress: {
                tag: "UniversalAddress",
                value:
                  "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                  "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
              },
              paused: false,
              configEpoch: "1",
            },
          },
          {
            role: "CoreState",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
            contractId:
              "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
            createdEventBlob:
              "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                  "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                id: "UNUSED",
              },
              feeRecipient:
                "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              genesisGuardianSetIndex: "0",
            },
          },
          {
            role: "transceiver Emitter",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
            contractId:
              "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
            createdEventBlob:
              "CgMyLjESngUKRQDxDqK4o1MkBfO50CubCzmKRqR7bEYohBQgJ4oryNiD1MoSEiDqfMINc/dv0Obkic7hqLBRbHNvzKamhRyZhq6E52VzlhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjIyOTAxMWU1M2I3NmZmYzBmY2IyNGZhNWNkYWYwY2MzOTQ3YzBmNDZjZjMyMTRmNGJhNDgzMjBlMTZkMDM3MgoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTlF4JQ7DmIGAEIqCiYKJAgBEiDigVm92ykCLoSSu5LZ9Ma3bCgrPBbgAe2Ozl3O5HojpRAe",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              owner:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              emitterId: "0",
              emitterAddress: {
                tag: "EmitterAddress",
                value:
                  "b229011e53b76ffc0fcb24fa5cdaf0cc3947c0f46cf3214f4ba48320e16d0372",
              },
              sequence: "3",
            },
          },
          {
            role: "covering ReplayNode",
            templateId:
              "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.Replay:GuardianGovernanceReplayNode",
            contractId:
              "000907844ffc25d448edaecd030f81481d97a946162dd7ba08926d9b9425e03ce1ca121220da1406e1b8f2e55832a2ed4f7364e4b83719eea8c503cce46c3b4d7c7aba974c",
            createdEventBlob:
              "CgMyLjESnwYKRQAJB4RP/CXUSO2uzQMPgUgdl6lGFi3XugiSbZuUJeA84coSEiDaFAbhuPLlWDKi7U9zZOS4NxnuqMUDzORsO018erqXTBINd29ybWhvbGUtY29yZRp4CkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIGUmVwbGF5GhxHdWFyZGlhbkdvdmVybmFuY2VSZXBsYXlOb2RlIq4DaqsDCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpICkZCRG50dDo2NGEzZDRhMWVmNDRkYWI4OWY0NGE3NmJkZThiNGM3NDFiMmEzOGE5MDU4MzVhMGRhOTkzNmExY2U0MjIzZDQ1ChwKGnIYChJEaWdlc3ROaWJibGVQcmVmaXgSAkIACtMBCtABas0BCsoBCscBYsQBCmAKWnJYChJEaWdlc3ROaWJibGVTdWZmaXgSQkJANjQ2NTk5YTMxMzE0ZTI3MGZjZmYzYmU2ODI1ZDliYjZlZTEwOGJjMjYxZTc4YWE0N2Q2MmFlMzIyMTg1OGRjOBICCgAKYApaclgKEkRpZ2VzdE5pYmJsZVN1ZmZpeBJCQkBmNDdkYTNiMTE0MmM5MTVjMzM5MzQyMjc1NjgxODhjMzg3MjQ0NzMwMjY4NTA0YTYwNzk1N2FhNjQxOGU5N2Q5EgIKACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTl0Z7w9DmIGAEIqCiYKJAgBEiC5ATT8MOsG/VSJm/yJ5FpvveIk90LZ9r0WCifLHBm89BAe",
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            createArgument: {
              guardianGovernance:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              namespace:
                "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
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
                        "646599a31314e270fcff3be6825d9bb6ee108bc261e78aa47d62ae3221858dc8",
                    },
                    {},
                  ],
                  [
                    {
                      tag: "DigestNibbleSuffix",
                      value:
                        "f47da3b1142c915c33934227568188c387244730268504a607957aa6418e97d9",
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
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: true,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-2bd6d2968d5b48393c72b478bdccf81b63d5e343b3953216531a6f93824c7221",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1134,
              nodeId: 1,
              contractId:
                "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
              templateId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                    "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQB2B5zgK1aXIkLwTWL3jiBQS/DAhHZ/noTFpch1qCxHsMoSEiASoFeGcF5zHEa3lHRQ7HujhDja43zcS5j3VZto+zmmWhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAIqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOTTosjoOYgYAQioKJgokCAESIDZ/sfmp41K7l1ickbqax3YEvtKwYpZJjMIzp7GNI/64EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:14.131508Z",
              packageName: "ntt",
              representativePackageId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMInAsSBGh4P7Q=",
      },
    ],
  },
  unpause: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "006a859a2950347e20835ae1efdd26250ad528c1996960610b850d84d2a0240f12ca121220cf91491f95f10f328667e920a2458c1954b11a65ee35e5f598f31f883f64729a",
            choice: "SetPaused",
            choiceArgument: {
              newPaused: false,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-acfe59e5483805ce70a3e457b69ee491bd033f49472638a7d9f6051eed87cd0f",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1205,
              nodeId: 1,
              contractId:
                "006a859a2950347e20835ae1efdd26250ad528c1996960610b850d84d2a0240f12ca121220cf91491f95f10f328667e920a2458c1954b11a65ee35e5f598f31f883f64729a",
              templateId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                    "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
                },
                paused: true,
                configEpoch: "2",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQBqhZopUDR+IINa4e/dJiUK1SjBmWlgYQuFDYTSoCQPEsoSEiDPkUkflfEPMoZn6SCiRYwZVLEaZe415fWY8x+IP2RymhIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAEKBAoCGAQqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOZV8Fj4OYgYAQioKJgokCAESIMW7MCZl5rlxZrkdLlFtZp279zquVnzmEyHAVAolZDG9EB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:06:10.989205Z",
              packageName: "ntt",
              representativePackageId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI2wwSBOl/6iU=",
      },
    ],
    managers: {
      managers: [
        {
          managerAddress:
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0076079ce02b56972242f04d62f78e20504bf0c084767f9e84c5a5c875a82c47b0ca12122012a05786705e731c46b7947450ec7ba38438dae37cdc4b98f7559b68fb39a65a",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "0087721111b87b1d66dd8854807ed9eade09534d780de6112dc492479240f5c176ca1212208b963be3d474b7af76271e152492c8d27fc1bb4b3f8e415aed385b1b65722b72",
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
                "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
              coreStateCid:
                "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
              consistencyLevel: "0",
              payer:
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              feeAllocation: null,
            },
          },
        },
      ],
      commandId:
        "wormhole-sdk-f29342e3e017c437429c902182c4513fdb5f9a7339347567df5213705e6a0133",
      actAs: [
        "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
          createdEventBlob:
            "CgMyLjESngUKRQDxDqK4o1MkBfO50CubCzmKRqR7bEYohBQgJ4oryNiD1MoSEiDqfMINc/dv0Obkic7hqLBRbHNvzKamhRyZhq6E52VzlhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjIyOTAxMWU1M2I3NmZmYzBmY2IyNGZhNWNkYWYwY2MzOTQ3YzBmNDZjZjMyMTRmNGJhNDgzMjBlMTZkMDM3MgoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTlF4JQ7DmIGAEIqCiYKJAgBEiDigVm92ykCLoSSu5LZ9Ma3bCgrPBbgAe2Ozl3O5HojpRAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1208,
              nodeId: 1,
              contractId:
                "0087721111b87b1d66dd8854807ed9eade09534d780de6112dc492479240f5c176ca1212208b963be3d474b7af76271e152492c8d27fc1bb4b3f8e415aed385b1b65722b72",
              templateId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
                admin:
                  "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                reserveCustodian:
                  "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                chainId: "75",
                managerId: "0",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
                },
                transceiverEmitterId: "0",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
                },
                tokenConfig: "BurnMint",
                tokenDecimals: "8",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                    "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
                },
                paused: false,
                configEpoch: "3",
              },
              createdEventBlob:
                "CgMyLjES6g0KRQCHchERuHsdZt2IVIB+2ereCVNNeA3mES3EkkeSQPXBdsoSEiCLljvj1HS3r3YnHhUkksjSf8G7Sz+OQVrtOFsbZXIrchIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOeF5cD4OYgYAQioKJgokCAESIMLKFNfNZf6yax9FECDLN5u9yrDnQOb22i5xhE+Rz+JIEB4=",
              interfaceViews: [],
              witnessParties: [
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:06:16.886753Z",
              packageName: "ntt",
              representativePackageId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI3QwSBJ9Cf94=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0087721111b87b1d66dd8854807ed9eade09534d780de6112dc492479240f5c176ca1212208b963be3d474b7af76271e152492c8d27fc1bb4b3f8e415aed385b1b65722b72",
          createdEventBlob:
            "CgMyLjES6g0KRQCHchERuHsdZt2IVIB+2ereCVNNeA3mES3EkkeSQPXBdsoSEiCLljvj1HS3r3YnHhUkksjSf8G7Sz+OQVrtOFsbZXIrchIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi1Alq0QkKSApGQkRudHQ6NjRhM2Q0YTFlZjQ0ZGFiODlmNDRhNzZiZGU4YjRjNzQxYjJhMzhhOTA1ODM1YTBkYTk5MzZhMWNlNDIyM2Q0NQpiCmA6XlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYgpgOl5TZGtCdXJuQWRtaW4tczYtNDBiNWYwNGI6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCgUKAxiWAQoECgIYAApbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAZjQ2YTA4YmVhY2YyOTlhMGJkMzIwOWUwZjkxZTg2YzAxZDZhNzU4ZTJjMWQ1MTY5N2M4YWE4ODM1OTdmMTdhNAoECgIYAArGAQrDAWrAAQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKUQpPQk13b3JtaG9sZS1udHQ6ZTBhMjcyZmZjZjUwMTg5Y2ZkZTNjZTUxMWQ1ZTIyYTIyNTgwOGNkNzgzMGRkOGJkOGE2ZTZlMzJkMTQ0M2QzMgoOCgx6CgoIQnVybk1pbnQKBAoCGBAKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAYTIxM2RmNmY4MWZiODEyMjViYWQzZTA0ZmM4NzAyNmYyMjBhOWZiOTExZDgwMDg4ZGY2NDEwNWEwNzIwZDMxOArQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KEkJ1cm5NaW50RmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAYqXlNka0J1cm5BZG1pbi1zNi00MGI1ZjA0Yjo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOeF5cD4OYgYAQioKJgokCAESIMLKFNfNZf6yax9FECDLN5u9yrDnQOb22i5xhE+Rz+JIEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:64a3d4a1ef44dab89f44a76bde8b4c741b2a38a905835a0da9936a1ce4223d45",
            admin:
              "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "0",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
            },
            transceiverEmitterId: "0",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
            },
            tokenConfig: "BurnMint",
            tokenDecimals: "8",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "a213df6f81fb81225bad3e04fc87026f220a9fb911d80088df64105a0720d318",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "3",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00f10ea2b8a3532405f3b9d02b9b0b398a46a47b6c4628841420278a2bc8d883d4ca121220ea7cc20d73f76fd0e6e489cee1a8b0516c736fcca6a6851c9986ae84e7657396",
          createdEventBlob:
            "CgMyLjESngUKRQDxDqK4o1MkBfO50CubCzmKRqR7bEYohBQgJ4oryNiD1MoSEiDqfMINc/dv0Obkic7hqLBRbHNvzKamhRyZhq6E52VzlhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYAApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAYjIyOTAxMWU1M2I3NmZmYzBmY2IyNGZhNWNkYWYwY2MzOTQ3YzBmNDZjZjMyMTRmNGJhNDgzMjBlMTZkMDM3MgoECgIYBipnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTlF4JQ7DmIGAEIqCiYKJAgBEiDigVm92ykCLoSSu5LZ9Ma3bCgrPBbgAe2Ozl3O5HojpRAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            emitterId: "0",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "b229011e53b76ffc0fcb24fa5cdaf0cc3947c0f46cf3214f4ba48320e16d0372",
            },
            sequence: "3",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "committed canonical CoinFactory",
          templateId:
            "0a624d6a07264860159e881ca7ff6b349f58e95f393c8861529089f9cd8ba474:Token.CIP0056.CoinFactory:CoinFactory",
          contractId:
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
      ],
      missing: [],
    },
    managers: {
      managers: [
        {
          managerAddress:
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0087721111b87b1d66dd8854807ed9eade09534d780de6112dc492479240f5c176ca1212208b963be3d474b7af76271e152492c8d27fc1bb4b3f8e415aed385b1b65722b72",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
            choice: "ProposeAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            },
          },
        },
      ],
      commandId:
        "ntt-admin-propose-32a64bff0a2aa7f0ed82075ae35345fa73967b9d95b7aa742e94359ad8db4265",
      actAs: [
        "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    acs: [
      {
        workflowId: "",
        contractEntry: {
          JsActiveContract: {
            createdEvent: {
              offset: 1161,
              nodeId: 1,
              contractId:
                "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
              templateId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
              contractKey: null,
              contractKeyHash: "",
              createArgument: {
                namespace:
                  "ntt:d891d4030365f818d14f1c7e2f734fda48f527dc7bed523256579c69d41c45e2",
                admin:
                  "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                guardianGovernance:
                  "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                nttCustody:
                  "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                reserveCustodian:
                  "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                chainId: "75",
                managerId: "2",
                managerAddress: {
                  tag: "NttManagerAddress",
                  value:
                    "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
                },
                transceiverEmitterId: "2",
                instrumentId: {
                  admin:
                    "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                  id: "sdk-owned-s6",
                },
                tokenConfig: "LockUnlock",
                tokenDecimals: "10",
                tokenAddress: {
                  tag: "UniversalAddress",
                  value:
                    "ccfd785ab89d084ca87ec752468dea58633a5db48dd00799763e3b60c22e269f",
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
                    "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
                },
                paused: false,
                configEpoch: "1",
              },
              createdEventBlob:
                "CgMyLjESrQ0KRQAxBskTHzWn5T7XFICNR7lmuVkLodP2t0FS6N2tOByOLsoSEiDZRnlvxBOV1nTKNayAmtc9yrQSuCOz18/+rItNwizp4BIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6ZDg5MWQ0MDMwMzY1ZjgxOGQxNGYxYzdlMmY3MzRmZGE0OGY1MjdkYzdiZWQ1MjMyNTY1NzljNjlkNDFjNDVlMgpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGNjZmQ3ODVhYjg5ZDA4NGNhODdlYzc1MjQ2OGRlYTU4NjMzYTVkYjQ4ZGQwMDc5OTc2M2UzYjYwYzIyZTI2OWYK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAPFhHPR89bKzWdQQZqelpAnaICsQMffsYXiE8cXgk8S2yhISIKegPZEQjmyqZTG3xgUouq0zuoSKsOYcyGb19rGvN7z4CgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhKl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5we/oOg5iBgBCKgomCiQIARIgHtq5L6mfTPj1GGUF39FEyu7Kd3jTycjHPcwdf8100zAQHg==",
              interfaceViews: [],
              witnessParties: [
                "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              signatories: [
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
                "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ],
              observers: [],
              createdAt: "2026-12-07T17:05:17.672385Z",
              packageName: "ntt",
              representativePackageId:
                "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
              acsDelta: true,
            },
            synchronizerId:
              "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
            reassignmentCounter: 0,
          },
        },
        streamContinuationToken: "CgMI6AsSBJEP/9k=",
      },
    ],
    flowUrl:
      "/v1/flows/transfer?manager=92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          createdEventBlob:
            "CgMyLjESrQ0KRQAxBskTHzWn5T7XFICNR7lmuVkLodP2t0FS6N2tOByOLsoSEiDZRnlvxBOV1nTKNayAmtc9yrQSuCOz18/+rItNwizp4BIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIilglqkwkKSApGQkRudHQ6ZDg5MWQ0MDMwMzY1ZjgxOGQxNGYxYzdlMmY3MzRmZGE0OGY1MjdkYzdiZWQ1MjMyNTY1NzljNjlkNDFjNDVlMgpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGNjZmQ3ODVhYjg5ZDA4NGNhODdlYzc1MjQ2OGRlYTU4NjMzYTVkYjQ4ZGQwMDc5OTc2M2UzYjYwYzIyZTI2OWYK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAPFhHPR89bKzWdQQZqelpAnaICsQMffsYXiE8cXgk8S2yhISIKegPZEQjmyqZTG3xgUouq0zuoSKsOYcyGb19rGvN7z4CgQKAhAACgQKAhgCKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhKl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5we/oOg5iBgBCKgomCiQIARIgHtq5L6mfTPj1GGUF39FEyu7Kd3jTycjHPcwdf8100zAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:d891d4030365f818d14f1c7e2f734fda48f527dc7bed523256579c69d41c45e2",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "ccfd785ab89d084ca87ec752468dea58633a5db48dd00799763e3b60c22e269f",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "1",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00dd47f81ec0de7e9bd86751b5ba25eecec9558fe319b6635c3faec735f5c97ffbca121220b181f80a65699fb594839450d6708743362d4848a19d9affc557e7d40d8c79ba",
          createdEventBlob:
            "CgMyLjESngUKRQDdR/gewN5+m9hnUbW6Je7OyVWP4xm2Y1w/rsc19cl/+8oSEiCxgfgKZWmftZSDlFDWcIdDNi1ISKGdmv/FV+fUDYx5uhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODYxMjVkYjRmZDFmMzNlMzVjNDJmMWI2MWQyZDc5OGMzZWEzMzU4NDRhNmYxZTM3YWMzMjAwYTk0NjMyOThjNwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTnB7+g6DmIGAEIqCiYKJAgBEiAp1jWUGh+tvDeo9mmWDHkDUYDC72BQ49G4M+gOlKRG1BAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "86125db4fd1f33e35c42f1b61d2d798c3ea335844a6f1e37ac3200a9463298c7",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00c3a37de740a893d6fc4f2d47fff24b92c5cb13ba085c5a28e61adaac6951e837ca121220ef3144de49b8419df8c3d3586017706c761b24c1db7e0ef026a602bbf0429ee8",
          createdEventBlob:
            "CgMyLjESgQYKRQDDo33nQKiT1vxPLUf/8kuSxcsTughcWijmGtqsaVHoN8oSEiDvMUTeSbhBnfjD01hgF3Bsdhskwdt+DvAmpgK78EKe6BIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhMl9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTkH+OI6DmIGAEIqCiYKJAgBEiB6syRtDwPLg2stUDJDlMXs8rXg7qTA6B2ydtQG9KBS8hAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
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
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "003106c9131f35a7e53ed714808d47b966b9590ba1d3f6b74152e8ddad381c8e2eca121220d946796fc41395d674ca35ac809ad73dcab412b823b3d7cffeac8b4dc22ce9e0",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0048a59439f6e1c9b428417dfd1f7bcbc6921dfdec2bedb8792d9787bd9a6097c5ca121220fe57c5766c8ad5630036f91a830542918afdd9e7f26eec6c76cf7617b7a41219",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
      ],
    },
  },
  accept: {
    envelope: {
      commands: [
        {
          ExerciseCommand: {
            templateId:
              "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
            contractId:
              "00642fafdad74af0f69f009ba474e8bed73b4304a951dab2e523d24588a13a0099ca121220559496d97e03c1dcdcc1142f2686a7c3d2b1ed36a657118a30c97dc9f665e00b",
            choice: "AcceptAdminTransfer",
            choiceArgument: {
              newAdmin:
                "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              ledgerCid:
                "00c3a37de740a893d6fc4f2d47fff24b92c5cb13ba085c5a28e61adaac6951e837ca121220ef3144de49b8419df8c3d3586017706c761b24c1db7e0ef026a602bbf0429ee8",
              vettedFactory: {
                tag: "TransferFactoryCid",
                value:
                  "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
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
        "wormhole-sdk-e72409da9151db3174f06e35110ee5383fd771a30c94638d2f3c205d1bfe7b5f",
      actAs: [
        "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
      ],
      disclosedContracts: [
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00642fafdad74af0f69f009ba474e8bed73b4304a951dab2e523d24588a13a0099ca121220559496d97e03c1dcdcc1142f2686a7c3d2b1ed36a657118a30c97dc9f665e00b",
          createdEventBlob:
            "CgMyLjES7Q4KRQBkL6/a10rw9p8Am6R06L7XO0MEqVHasuUj0kWIoToAmcoSEiBVlJbZfgPB3NzBFC8mhqfD0rHtNqZXEYowyX3J9mXgCxIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6ZDg5MWQ0MDMwMzY1ZjgxOGQxNGYxYzdlMmY3MzRmZGE0OGY1MjdkYzdiZWQ1MjMyNTY1NzljNjlkNDFjNDVlMgpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGNjZmQ3ODVhYjg5ZDA4NGNhODdlYzc1MjQ2OGRlYTU4NjMzYTVkYjQ4ZGQwMDc5OTc2M2UzYjYwYzIyZTI2OWYK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAPFhHPR89bKzWdQQZqelpAnaICsQMffsYXiE8cXgk8S2yhISIKegPZEQjmyqZTG3xgUouq0zuoSKsOYcyGb19rGvN7z4CgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhMlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE58VmdQA5iBgBCKgomCiQIARIgI7Gz8QVFyM2bFkpOa5DucVCUE3PzH6byGESKiZh3rBsQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
        {
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00c3a37de740a893d6fc4f2d47fff24b92c5cb13ba085c5a28e61adaac6951e837ca121220ef3144de49b8419df8c3d3586017706c761b24c1db7e0ef026a602bbf0429ee8",
          createdEventBlob:
            "CgMyLjESgQYKRQDDo33nQKiT1vxPLUf/8kuSxcsTughcWijmGtqsaVHoN8oSEiDvMUTeSbhBnfjD01hgF3Bsdhskwdt+DvAmpgK78EKe6BIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhMl9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTkH+OI6DmIGAEIqCiYKJAgBEiB6syRtDwPLg2stUDJDlMXs8rXg7qTA6B2ydtQG9KBS8hAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
        },
      ],
      synchronizerId:
        "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
      packageIdSelectionPreference: [
        "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e",
      ],
    },
    flowUrl:
      "/v1/flows/transfer?manager=92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "00642fafdad74af0f69f009ba474e8bed73b4304a951dab2e523d24588a13a0099ca121220559496d97e03c1dcdcc1142f2686a7c3d2b1ed36a657118a30c97dc9f665e00b",
          createdEventBlob:
            "CgMyLjES7Q4KRQBkL6/a10rw9p8Am6R06L7XO0MEqVHasuUj0kWIoToAmcoSEiBVlJbZfgPB3NzBFC8mhqfD0rHtNqZXEYowyX3J9mXgCxIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi+glq9wkKSApGQkRudHQ6ZDg5MWQ0MDMwMzY1ZjgxOGQxNGYxYzdlMmY3MzRmZGE0OGY1MjdkYzdiZWQ1MjMyNTY1NzljNjlkNDFjNDVlMgpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgEClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5CgQKAhgECoQBCoEBan8KawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhChAKDkIMc2RrLW93bmVkLXM2ChAKDnoMCgpMb2NrVW5sb2NrCgQKAhgUCloKWHJWChBVbml2ZXJzYWxBZGRyZXNzEkJCQGNjZmQ3ODVhYjg5ZDA4NGNhODdlYzc1MjQ2OGRlYTU4NjMzYTVkYjQ4ZGQwMDc5OTc2M2UzYjYwYzIyZTI2OWYK0AEKzQFiygEKxwEKAhgEEsABar0BClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBiMWZmNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDBjMmFhNWU4YjJjMWYzYTZkMGE5YjFjMmQzZTRmNWE2YjdjOGQ5ZTBmCgQKAhgkCmEKX3JdChJUcmFuc2ZlckZhY3RvcnlDaWQSR0pFAPFhHPR89bKzWdQQZqelpAnaICsQMffsYXiE8cXgk8S2yhISIKegPZEQjmyqZTG3xgUouq0zuoSKsOYcyGb19rGvN7z4CgQKAhAACgQKAhgCCmIKYFJeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YSpfU2RrTnR0Q3VzdG9keS1zNi1jODEyYTc2ZDo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhMlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE58VmdQA5iBgBCKgomCiQIARIgI7Gz8QVFyM2bFkpOa5DucVCUE3PzH6byGESKiZh3rBsQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:d891d4030365f818d14f1c7e2f734fda48f527dc7bed523256579c69d41c45e2",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "ccfd785ab89d084ca87ec752468dea58633a5db48dd00799763e3b60c22e269f",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "1",
            pendingAdmin:
              "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00dd47f81ec0de7e9bd86751b5ba25eecec9558fe319b6635c3faec735f5c97ffbca121220b181f80a65699fb594839450d6708743362d4848a19d9affc557e7d40d8c79ba",
          createdEventBlob:
            "CgMyLjESngUKRQDdR/gewN5+m9hnUbW6Je7OyVWP4xm2Y1w/rsc19cl/+8oSEiCxgfgKZWmftZSDlFDWcIdDNi1ISKGdmv/FV+fUDYx5uhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODYxMjVkYjRmZDFmMzNlMzVjNDJmMWI2MWQyZDc5OGMzZWEzMzU4NDRhNmYxZTM3YWMzMjAwYTk0NjMyOThjNwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTnB7+g6DmIGAEIqCiYKJAgBEiAp1jWUGh+tvDeo9mmWDHkDUYDC72BQ49G4M+gOlKRG1BAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "86125db4fd1f33e35c42f1b61d2d798c3ea335844a6f1e37ac3200a9463298c7",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00c3a37de740a893d6fc4f2d47fff24b92c5cb13ba085c5a28e61adaac6951e837ca121220ef3144de49b8419df8c3d3586017706c761b24c1db7e0ef026a602bbf0429ee8",
          createdEventBlob:
            "CgMyLjESgQYKRQDDo33nQKiT1vxPLUf/8kuSxcsTughcWijmGtqsaVHoN8oSEiDvMUTeSbhBnfjD01hgF3Bsdhskwdt+DvAmpgK78EKe6BIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsoCascCCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpjCmE6X1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhClsKWXJXChFOdHRNYW5hZ2VyQWRkcmVzcxJCQkA5MmE0ODEwNWRjODU5MjBiMDA1Zjg3MWRkYzdmMDBkZDllNGIyY2ZlYWM5NWIwNThiNzhmNDhkYjI1NzAwOTc5ChAKDjIMMC4wMDAwMDAwMDAwCgQKAloAKmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhMl9TZGtPd25lZEFkbWluLXM2LWZiOWEwZjU4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTkH+OI6DmIGAEIqCiYKJAgBEiB6syRtDwPLg2stUDJDlMXs8rXg7qTA6B2ydtQG9KBS8hAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            admin:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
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
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "00642fafdad74af0f69f009ba474e8bed73b4304a951dab2e523d24588a13a0099ca121220559496d97e03c1dcdcc1142f2686a7c3d2b1ed36a657118a30c97dc9f665e00b",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0048a59439f6e1c9b428417dfd1f7bcbc6921dfdec2bedb8792d9787bd9a6097c5ca121220fe57c5766c8ad5630036f91a830542918afdd9e7f26eec6c76cf7617b7a41219",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
      ],
    },
  },
  acceptBack: {
    flowUrl:
      "/v1/flows/transfer?manager=92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
    flow: {
      flow: "transfer",
      disclosures: [
        {
          role: "NttManager",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Manager:NttManager",
          contractId:
            "0010d467306e978b0d4845c8ce0809fce0a7f9e01433e48bc6be5ded597ca4c8dbca121220d85058470c832d7537b3b42563aae9ff8cf29ee641c7c27ec45e200a0299b685",
          createdEventBlob:
            "CgMyLjES6A4KRQAQ1GcwbpeLDUhFyM4ICfzgp/ngFDPki8a+Xe1ZfKTI28oSEiDYUFhHDIMtdTeztCVjqun/jPKe5kHHwn7EXiAKApm2hRIDbnR0GmYKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSB01hbmFnZXIaCk50dE1hbmFnZXIi9Qlq8gkKSApGQkRudHQ6ZDg5MWQ0MDMwMzY1ZjgxOGQxNGYxYzdlMmY3MzRmZGE0OGY1MjdkYzdiZWQ1MjMyNTY1NzljNjlkNDFjNDVlMgpeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKYwphOl9TZGtOdHRDdXN0b2R5LXM2LWM4MTJhNzZkOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoFCgMYlgEKBAoCGAQKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDkyYTQ4MTA1ZGM4NTkyMGIwMDVmODcxZGRjN2YwMGRkOWU0YjJjZmVhYzk1YjA1OGI3OGY0OGRiMjU3MDA5NzkKBAoCGAQKhAEKgQFqfwprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKEAoOQgxzZGstb3duZWQtczYKEAoOegwKCkxvY2tVbmxvY2sKBAoCGBQKWgpYclYKEFVuaXZlcnNhbEFkZHJlc3MSQkJAY2NmZDc4NWFiODlkMDg0Y2E4N2VjNzUyNDY4ZGVhNTg2MzNhNWRiNDhkZDAwNzk5NzYzZTNiNjBjMjJlMjY5ZgrQAQrNAWLKAQrHAQoCGAQSwAFqvQEKWwpZclcKEU50dE1hbmFnZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGIxZmY1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKWApWclQKDkVtaXR0ZXJBZGRyZXNzEkJCQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMGMyYWE1ZThiMmMxZjNhNmQwYTliMWMyZDNlNGY1YTZiN2M4ZDllMGYKBAoCGCQKYQpfcl0KElRyYW5zZmVyRmFjdG9yeUNpZBJHSkUA8WEc9Hz1srNZ1BBmp6WkCdogKxAx9+xheITxxeCTxLbKEhIgp6A9kRCObKplMbfGBSi6rTO6hIqw5hzIZvX2sa83vPgKBAoCEAAKBAoCGAQKZwplUmMKYTpfU2RrT3duZWRBZG1pbi1zNi1mYjlhMGY1ODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqX1Nka050dEN1c3RvZHktczYtYzgxMmE3NmQ6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhKlpTZGtPdGhlci1zNi0yZDBjZDBmMTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEyX1Nka093bmVkQWRtaW4tczYtZmI5YTBmNTg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOZvBCEEOYgYAQioKJgokCAESIObkn08Iw0FbKYqWJP08GZiJGXlmdU9n3lWebG07kKgrEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            namespace:
              "ntt:d891d4030365f818d14f1c7e2f734fda48f527dc7bed523256579c69d41c45e2",
            admin:
              "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            nttCustody:
              "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            reserveCustodian:
              "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            chainId: "75",
            managerId: "2",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
            },
            transceiverEmitterId: "2",
            instrumentId: {
              admin:
                "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "sdk-owned-s6",
            },
            tokenConfig: "LockUnlock",
            tokenDecimals: "10",
            tokenAddress: {
              tag: "UniversalAddress",
              value:
                "ccfd785ab89d084ca87ec752468dea58633a5db48dd00799763e3b60c22e269f",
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
                "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
            },
            paused: false,
            configEpoch: "2",
            pendingAdmin:
              "SdkOwnedAdmin-s6-fb9a0f58::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          },
        },
        {
          role: "transceiver Emitter",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:Emitter",
          contractId:
            "00dd47f81ec0de7e9bd86751b5ba25eecec9558fe319b6635c3faec735f5c97ffbca121220b181f80a65699fb594839450d6708743362d4848a19d9affc557e7d40d8c79ba",
          createdEventBlob:
            "CgMyLjESngUKRQDdR/gewN5+m9hnUbW6Je7OyVWP4xm2Y1w/rsc19cl/+8oSEiCxgfgKZWmftZSDlFDWcIdDNi1ISKGdmv/FV+fUDYx5uhINd29ybWhvbGUtY29yZRpiCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaB0VtaXR0ZXIiwwJqwAIKawppOmdTZGtHdWFyZGlhbkdvdmVybmFuY2UtczYtZDRkOTUxMzg6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYBApYClZyVAoORW1pdHRlckFkZHJlc3MSQkJAODYxMjVkYjRmZDFmMzNlMzVjNDJmMWI2MWQyZDc5OGMzZWEzMzU4NDRhNmYxZTM3YWMzMjAwYTk0NjMyOThjNwoECgIYBCpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTnB7+g6DmIGAEIqCiYKJAgBEiAp1jWUGh+tvDeo9mmWDHkDUYDC72BQ49G4M+gOlKRG1BAe",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            owner:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            emitterId: "2",
            emitterAddress: {
              tag: "EmitterAddress",
              value:
                "86125db4fd1f33e35c42f1b61d2d798c3ea335844a6f1e37ac3200a9463298c7",
            },
            sequence: "2",
          },
        },
        {
          role: "CoreState",
          templateId:
            "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225:Wormhole.Core.State:CoreState",
          contractId:
            "00f266aa410441657cf2244f0a7b7054353a24d31fd175ef91f4817df9286b7887ca1212201c3bb6e6007bda2e47df19c0a01219dc5f879b061d423a441b40788006aee685",
          createdEventBlob:
            "CgMyLjESowkKRQDyZqpBBEFlfPIkTwp7cFQ1OiTTH9F175H0gX35KGt4h8oSEiAcO7bmAHvaLkffGcCgEhncX4ebBh1COkQbQHiABq7mhRINd29ybWhvbGUtY29yZRpkCkAxYzllMmZmYWRlYzE2MzdjOGY5MDg2ODg2NDM5NDhhNzE1MjdhNThjMDBhNDE5NjRmYjBjYTY1MGFjZmIwMjI1EghXb3JtaG9sZRIEQ29yZRIFU3RhdGUaCUNvcmVTdGF0ZSLlBWriBQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKBQoDGJYBCgQKAhgCClgKVnJUCg5FbWl0dGVyQWRkcmVzcxJCQkAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA0CgQKAhgACo8CCowCYokCCoYCCgIYABL/AWr8AQr5AQr2AVrzAQrwAWrtAQpBCj9yPQoPR3VhcmRpYW5BZGRyZXNzEipCKGJlZmE0MjlkNTdjZDE4YjdmOGE0ZDkxYTJkYTlhYjRhZjA1ZDBmYmUKpwEKpAFSoQEKngFymwEKEUd1YXJkaWFuUHVibGljS2V5EoUBQoIBMDRkNGE0NjI5OTc5ZjBjOWZhMGYwYmI1NGVkZjMzZjg3YzhjNWExZjQyYzAzNTBhMzBkNjhmN2U5NjcwMjNlMzRlNDk1YThlYmY1MTAxMDM2ZDBmZDY2ZTNiMGE4YzdjNjFiNjVmY2VlYWY0ODdhYjNjZDFiNWI3YjUwYmViNzk3MAoECgIYAAoECgJSAAp9CntqeQprCmk6Z1Nka0ZlZUluc3RydW1lbnRBZG1pbi1zNi00ZjFkZjAzYTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEKCgoIQgZVTlVTRUQKYwphOl9TZGtGZWVDdXN0b2R5LXM2LTliMzk3MGJlOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQoECgIYACpfU2RrRmVlQ3VzdG9keS1zNi05YjM5NzBiZTo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE5WX5xOg5iBgBCKgomCiQIARIgunjmvdgALh8LMwTDU0xPbG3GYcSb8jgXvUWd6lkpviAQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
                "SdkFeeInstrumentAdmin-s6-4f1df03a::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
              id: "UNUSED",
            },
            feeRecipient:
              "SdkFeeCustody-s6-9b3970be::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            genesisGuardianSetIndex: "0",
          },
        },
        {
          role: "LockedLedger",
          templateId:
            "c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e:Wormhole.Ntt.Ledger:LockedLedger",
          contractId:
            "00679081ae1155aebed483bc0ff3e770952e7333e8f2c526cc48adb69bac7fb32cca121220b7ffcd6afdefa83bbbff19436bd6c0c257affe083102b774530ec3ef07b3fa1d",
          createdEventBlob:
            "CgMyLjES9wUKRQBnkIGuEVWuvtSDvA/z53CVLnMz6PLFJsxIrbabrH+zLMoSEiC3/81q/e+oO7v/GUNr1sDCV6/+CDECt3RTDsPvB7P6HRIDbnR0GmcKQGM2OTY0ZmUzNWYyMjMyMjg4MjJkMzg5Y2Q4NWIxMzg0Y2Y2NWY1ZWU5YTAxYjVlN2NjMTg0OWE1ZDMwNzg1MGUSCFdvcm1ob2xlEgNOdHQSBkxlZGdlchoMTG9ja2VkTGVkZ2VyIsUCasICCmsKaTpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpeClw6WlNka090aGVyLXM2LTJkMGNkMGYxOjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YQpbCllyVwoRTnR0TWFuYWdlckFkZHJlc3MSQkJAOTJhNDgxMDVkYzg1OTIwYjAwNWY4NzFkZGM3ZjAwZGQ5ZTRiMmNmZWFjOTViMDU4Yjc4ZjQ4ZGIyNTcwMDk3OQoQCg4yDDAuMDAwMDAwMDAwMAoECgJaACpnU2RrR3VhcmRpYW5Hb3Zlcm5hbmNlLXM2LWQ0ZDk1MTM4OjoxMjIwNTJlMjA0YTA4NjE1ZTQwZGMzMWRhYmEyN2IxNTlhYzA5NGJmZTlmY2QyYmY2ZDZkZDdkOWE0ZjgyNjUyMTM4YTJaU2RrT3RoZXItczYtMmQwY2QwZjE6OjEyMjA1MmUyMDRhMDg2MTVlNDBkYzMxZGFiYTI3YjE1OWFjMDk0YmZlOWZjZDJiZjZkNmRkN2Q5YTRmODI2NTIxMzhhOaxO+EAOYgYAQioKJgokCAESIOi7TqSetygvzZZzPCK3Kedx1GiHecwv/DGe2OgjnrbKEB4=",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            guardianGovernance:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            admin:
              "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            managerAddress: {
              tag: "NttManagerAddress",
              value:
                "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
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
            "00f1611cf47cf5b2b359d41066a7a5a409da202b1031f7ec617884f1c5e093c4b6ca121220a7a03d91108e6caa6531b7c60528baad33ba848ab0e61cc866f5f6b1af37bcf8",
          createdEventBlob:
            "CgMyLjES0wMKRQDxYRz0fPWys1nUEGanpaQJ2iArEDH37GF4hPHF4JPEtsoSEiCnoD2REI5sqmUxt8YFKLqtM7qEirDmHMhm9faxrze8+BINdG9rZW4tY2lwMDA1NhpsCkAwYTYyNGQ2YTA3MjY0ODYwMTU5ZTg4MWNhN2ZmNmIzNDlmNThlOTVmMzkzYzg4NjE1MjkwODlmOWNkOGJhNDc0EgVUb2tlbhIHQ0lQMDA1NhILQ29pbkZhY3RvcnkaC0NvaW5GYWN0b3J5Im9qbQprCmk6Z1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGEqZ1Nka0d1YXJkaWFuR292ZXJuYW5jZS1zNi1kNGQ5NTEzODo6MTIyMDUyZTIwNGEwODYxNWU0MGRjMzFkYWJhMjdiMTU5YWMwOTRiZmU5ZmNkMmJmNmQ2ZGQ3ZDlhNGY4MjY1MjEzOGE59NaZOg5iBgBCKgomCiQIARIgH/Q3bG4QYWxPxLRD2VB/oXAM+s5QqZ7dFbCYXHZ6ovUQHg==",
          synchronizerId:
            "synchronizer-1::12209a692e805c48eafa334a737bffa17e6784168198110b2f01499fa355bdecff56",
          createArgument: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "2d6ee68dfcb951a352e818ec69960300690de225cd3e53c4ca76bf375ebf275a",
          contractId:
            "00f47e0645a73538d94b96075c62f0ad5965b8b67368b560d57f10fa1948b8e8baca121220624b071e3e51503f21bfef8876074235f0e3b43c2eddf24680deac01fe4119ea",
          chainId: 75,
          managerId: "1",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-lock-s6",
          },
          reserveCustodian:
            "SdkNttCustody-s6-c812a76d::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "92a48105dc85920b005f871ddc7f00dd9e4b2cfeac95b058b78f48db25700979",
          contractId:
            "0010d467306e978b0d4845c8ce0809fce0a7f9e01433e48bc6be5ded597ca4c8dbca121220d85058470c832d7537b3b42563aae9ff8cf29ee641c7c27ec45e200a0299b685",
          chainId: 75,
          managerId: "2",
          tokenConfig: "LockUnlock",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "sdk-owned-s6",
          },
          reserveCustodian:
            "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 10,
          admin:
            "SdkOther-s6-2d0cd0f1::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
            "f46a08beacf299a0bd3209e0f91e86c01d6a758e2c1d51697c8aa883597f17a4",
          contractId:
            "0048a59439f6e1c9b428417dfd1f7bcbc6921dfdec2bedb8792d9787bd9a6097c5ca121220fe57c5766c8ad5630036f91a830542918afdd9e7f26eec6c76cf7617b7a41219",
          chainId: 75,
          managerId: "0",
          tokenConfig: "BurnMint",
          instrumentId: {
            admin:
              "SdkGuardianGovernance-s6-d4d95138::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
            id: "wormhole-ntt:e0a272ffcf50189cfde3ce511d5e22a225808cd7830dd8bd8a6e6e32d1443d32",
          },
          reserveCustodian:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
          paused: false,
          tokenDecimals: 8,
          admin:
            "SdkBurnAdmin-s6-40b5f04b::122052e204a08615e40dc31daba27b159ac094bfe9fcd2bf6d6dd7d9a4f82652138a",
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
      ],
    },
  },
};
