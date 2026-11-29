package platforminterface

import (
	"context"
	"reflect"
	"testing"
	"unsafe"

	jetskipb "lsrestored/gen/google/internal_/cloud/code/v1internal/v1internal_jetski_service_go_proto"
	cascadepluginspb "lsrestored/gen/third_party/jetski/cascade_plugins_pb/cascade_plugins_go_proto"
	commonpb "lsrestored/gen/third_party/jetski/codeium_common_pb/codeium_common_go_proto"
	lspb "lsrestored/gen/third_party/jetski/language_server_pb/language_server_go_proto"
	"lsrestored/modelapiinterface"
)

func assertUnimplementedErr(t *testing.T, method string, err error) {
	t.Helper()
	if err == nil {
		t.Fatalf("%s: expected error %q, got nil", method, "unimplemented")
	}
	if err.Error() != "unimplemented" {
		t.Fatalf("%s: expected error %q, got %q", method, "unimplemented", err.Error())
	}
}

func TestRTTIShapeAndInterfaceSatisfaction(t *testing.T) {
	if sz := unsafe.Sizeof(Unimplemented{}); sz != 0 {
		t.Fatalf("sizeof(Unimplemented) = %d, want 0", sz)
	}
	if align := unsafe.Alignof(Unimplemented{}); align != 1 {
		t.Fatalf("alignof(Unimplemented) = %d, want 1", align)
	}

	clientType := reflect.TypeOf((*Client)(nil)).Elem()
	if got := clientType.NumMethod(); got != 21 {
		t.Fatalf("Client method count = %d, want 21", got)
	}

	urlRewriterType := reflect.TypeOf((*URLRewriter)(nil)).Elem()
	if got := urlRewriterType.NumMethod(); got != 1 {
		t.Fatalf("URLRewriter method count = %d, want 1", got)
	}
	if _, ok := urlRewriterType.MethodByName("RewriteURL"); !ok {
		t.Fatalf("URLRewriter missing RewriteURL method")
	}

	unimpPtrType := reflect.TypeOf((*Unimplemented)(nil))
	if got := unimpPtrType.NumMethod(); got != 21 {
		t.Fatalf("*Unimplemented method count = %d, want 21", got)
	}
	if !unimpPtrType.Implements(clientType) {
		t.Fatalf("*Unimplemented does not implement Client")
	}
	if unimpPtrType.Implements(urlRewriterType) {
		t.Fatalf("*Unimplemented unexpectedly implements URLRewriter")
	}

	// Binary RTTI shows value Unimplemented has 0 methods; all 21 are pointer-receiver methods.
	unimpValType := reflect.TypeOf(Unimplemented{})
	if got := unimpValType.NumMethod(); got != 0 {
		t.Fatalf("Unimplemented value method count = %d, want 0", got)
	}
	if unimpValType.Implements(clientType) {
		t.Fatalf("Unimplemented value unexpectedly implements Client")
	}
}

func TestUnimplementedMethodsReturnExpectedValuesAndErrors(t *testing.T) {
	ctx := context.Background()

	// Exercise both non-nil and nil receivers via the Client interface.
	for _, tc := range []struct {
		name   string
		client Client
	}{
		{name: "non-nil", client: &Unimplemented{}},
		{name: "nil-receiver", client: (*Unimplemented)(nil)},
	} {
		t.Run(tc.name, func(t *testing.T) {
			c := tc.client

			if resp, err := c.GetCascadeNuxes(ctx); resp != nil {
				t.Fatalf("GetCascadeNuxes: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetCascadeNuxes", err)
			}

			if resp, err := c.RegisterInteraction(ctx, &lspb.RegisterInteractionRequest{}); resp != nil {
				t.Fatalf("RegisterInteraction: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "RegisterInteraction", err)
			}

			if resp, err := c.RegisterGdmUser(ctx, &lspb.RegisterGdmUserRequest{}); resp != nil {
				t.Fatalf("RegisterGdmUser: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "RegisterGdmUser", err)
			}

			if resp, err := c.GetUserStatus(ctx, true); resp != nil {
				t.Fatalf("GetUserStatus: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetUserStatus", err)
			}

			if resp, err := c.GetProfileData(ctx, &lspb.GetProfileDataRequest{}); resp != nil {
				t.Fatalf("GetProfileData: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetProfileData", err)
			}

			if resp, err := c.GetWebSearchResults(ctx, &modelapiinterface.WebSearchRequest{Query: "test"}); resp != nil {
				t.Fatalf("GetWebSearchResults: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetWebSearchResults", err)
			}

			if resp, err := c.GetAvailableCascadePlugins(ctx, &cascadepluginspb.GetAvailableCascadePluginsRequest{}); resp != nil {
				t.Fatalf("GetAvailableCascadePlugins: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetAvailableCascadePlugins", err)
			}

			if resp, err := c.GetCascadePluginById(ctx, &cascadepluginspb.GetCascadePluginByIdRequest{}); resp != nil {
				t.Fatalf("GetCascadePluginById: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetCascadePluginById", err)
			}

			if denied, err := c.IsUrlDenied(ctx, "https://example.com"); denied {
				t.Fatalf("IsUrlDenied: got true, want false")
			} else {
				assertUnimplementedErr(t, "IsUrlDenied", err)
			}

			if clean, reason, err := c.CheckURLAntivirus(ctx, "https://example.com"); clean || reason != "" {
				t.Fatalf("CheckURLAntivirus: got (%v, %q), want (false, %q)", clean, reason, "")
			} else {
				assertUnimplementedErr(t, "CheckURLAntivirus", err)
			}

			if resp, err := c.UpdateUserAccountSettings(ctx, &commonpb.UserAccountSettings{}); resp != nil {
				t.Fatalf("UpdateUserAccountSettings: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "UpdateUserAccountSettings", err)
			}

			if resp, err := c.FetchUserInfo(ctx); resp != nil {
				t.Fatalf("FetchUserInfo: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "FetchUserInfo", err)
			}

			if resp, err := c.SetUserInfo(ctx, &jetskipb.UserSettings{}); resp != nil {
				t.Fatalf("SetUserInfo: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "SetUserInfo", err)
			}

			if resp, err := c.FetchAdminControls(ctx); resp != nil {
				t.Fatalf("FetchAdminControls: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "FetchAdminControls", err)
			}

			if resp, err := c.FetchBAICAdminControls(ctx); resp != nil {
				t.Fatalf("FetchBAICAdminControls: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "FetchBAICAdminControls", err)
			}

			if resp, err := c.LoadCodeAssist(ctx, false); resp != nil {
				t.Fatalf("LoadCodeAssist: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "LoadCodeAssist", err)
			}

			if resp, err := c.FetchAvailableModels(ctx, true); resp != nil {
				t.Fatalf("FetchAvailableModels: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "FetchAvailableModels", err)
			}

			if resp, err := c.GetBuildWithGooglePlugins(ctx, &lspb.GetBuildWithGooglePluginsRequest{}); resp != nil {
				t.Fatalf("GetBuildWithGooglePlugins: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "GetBuildWithGooglePlugins", err)
			}

			if resp, err := c.FetchFromTrawlerCache(ctx, &jetskipb.FetchFromTrawlerCacheRequest{}); resp != nil {
				t.Fatalf("FetchFromTrawlerCache: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "FetchFromTrawlerCache", err)
			}

			if resp, err := c.RetrieveUserQuotaSummary(ctx, true); resp != nil {
				t.Fatalf("RetrieveUserQuotaSummary: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "RetrieveUserQuotaSummary", err)
			}

			if resp, err := c.ClaimBankedQuotaReset(ctx, "reset-1", "req-1"); resp != nil {
				t.Fatalf("ClaimBankedQuotaReset: got non-nil resp %v", resp)
			} else {
				assertUnimplementedErr(t, "ClaimBankedQuotaReset", err)
			}
		})
	}
}

func TestUnimplementedReturnsFreshErrorPerCall(t *testing.T) {
	u := &Unimplemented{}
	ctx := context.Background()
	_, err1 := u.GetCascadeNuxes(ctx)
	_, err2 := u.GetCascadeNuxes(ctx)
	assertUnimplementedErr(t, "first", err1)
	assertUnimplementedErr(t, "second", err2)
	if err1 == err2 {
		t.Fatalf("expected fresh errors.New allocation per call (matching mallocgc in binary), got identical pointer")
	}
}

type partialClient struct {
	Unimplemented
}

func (*partialClient) IsUrlDenied(ctx context.Context, url string) (bool, error) {
	return url == "https://denied.example", nil
}

func TestEmbeddingUnimplemented(t *testing.T) {
	var c Client = &partialClient{}
	ctx := context.Background()

	denied, err := c.IsUrlDenied(ctx, "https://denied.example")
	if err != nil || !denied {
		t.Fatalf("overridden IsUrlDenied = (%v, %v), want (true, nil)", denied, err)
	}

	_, err = c.FetchAdminControls(ctx)
	assertUnimplementedErr(t, "FetchAdminControls", err)
}

type stubURLRewriter struct{}

func (*stubURLRewriter) RewriteURL(ctx context.Context, url string) (string, error) {
	return url + "?rewritten=1", nil
}

func TestURLRewriterInterface(t *testing.T) {
	var r URLRewriter = &stubURLRewriter{}
	got, err := r.RewriteURL(context.Background(), "https://example.com")
	if err != nil {
		t.Fatalf("RewriteURL unexpected error: %v", err)
	}
	if want := "https://example.com?rewritten=1"; got != want {
		t.Fatalf("RewriteURL = %q, want %q", got, want)
	}
}
