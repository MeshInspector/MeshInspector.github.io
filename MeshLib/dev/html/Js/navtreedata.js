/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f12cb35fee291c54b6694e6145549a0",
"__all_8d_8mts.html#a2e9d7335d413c44a696eec45ee3abec0",
"__all_8d_8mts.html#a404a74bd0ee0244bde1dcd1b42f2a19ca1a2060aff8585b4c61d8d4ddd9fa42fd",
"__all_8d_8mts.html#a5274a0092c93adf87a0f80e5671b536b",
"__all_8d_8mts.html#a680175edbefb3081cf4fd2726394a0d3",
"__all_8d_8mts.html#a7b5eb9c8493bdd6a194b2b1edccda9f1",
"__all_8d_8mts.html#a8d54306aa36aff6b6e1769fcc7ba933ea27b0ebf4cf1f131b9b4e90ccd25a9f81",
"__all_8d_8mts.html#a9f0e5684612c667618cc57f9db234785",
"__all_8d_8mts.html#ab152e38addc9865a033ed991583c1395a7e6cd07d48e0ebcf02571a864b3f94b9",
"__all_8d_8mts.html#ac87ecca987c3f0c04423a42c8f007683",
"__all_8d_8mts.html#adae59f30dc0f6d53a592bd342d9bc118",
"__all_8d_8mts.html#aecc6e79f0c5ad8f01a14e1279612842d",
"__all_8d_8mts.html#afd447730a284b31a9cae3d4dd80e7146",
"classAABBTreePolyline3.html#a60e5d554a9284b5875b47426c527dcd0",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#aa6ced8bf14f23ec67242e1500bce2ad9",
"classAngleMeasurementObject.html#a0a3515d55b6dc41a602e3defa88e90c5",
"classBSplineSurfaceFitSettings.html#ad4434f9f3c8120b3d8d183e69537d53f",
"classBitSet.html#ac61fa9c5e2b0f615fb64b233dc89edf7",
"classBox2d.html#a0038bc95a9a2663c5ad767ee11d4ffec",
"classBox3i64.html#a2fe1b5071e9fdaece81d6adadd9d2423",
"classBuffer__MR__ObjId__MR__ObjId.html#a02a2e3253acfc910dd82c92c18a5ed00",
"classChangVoxelSelectionAction.html#a00a8f82f8ea8deeb0e91831280fcfb42",
"classChangePolylinePointsAction.html#a16be399c8fd3da8841945e69b74f7bb5",
"classColor.html#a0beb74989fcba22dfdb567f0a907d881",
"classConeObject.html#ab19115732ed8ef599786ab4d9cf59731",
"classCylinder3d.html#afffcf6119298031b7f5815784d626a67",
"classDeloneFlipsCache.html#a4691a742af67c92487695b8b903de941",
"classDistanceMapToWorld.html#a0cd5742e743a3beb472308a963f83232",
"classEdgeBitSet.html#a38c62759599fc3132c2f935c35975776",
"classEdgePathsBuilderT__MR__TrivialMetricToPenalty.html#a764ad8b57e8690de3e7e9f8c5e43f11e",
"classEndMillTool.html#a14c946873f91a1aceb9f309c924ffdad",
"classFaceFace.html#aeb8fd960951a2e83c446b102a64dade2",
"classFeatureObject.html#a179cea919aa09b52d216c205a92c93ed",
"classFeatures_1_1MeasureResult__Distance.html#ac0cc4061da5c512e6602c24c692e3fec",
"classFillingSurface_1_1CellularSurface_1_1Params.html#a06079ed3a353ce86ab7481c9d943daff",
"classFloatGrid.html",
"classGraphEdgeBitSet.html#a64d1a3b969445d1db7c5e12c29dc9043",
"classHexPalette.html#a1091a9f142e7dce3f39554c64c08727c",
"classImproveSamplingSettings.html#aacd8b038e472a8ed06d2a54b08593af3",
"classLine2f.html#aa201f3c89d608e9794949e763cda41f3",
"classLineSegm3f.html#ac0c84e3bbaaf0d5ea39a060643972c49",
"classMatrix2d.html#a7012ddf352c11d24e6f2478619d32ab3",
"classMatrix4d.html#a6f3b92e5bc27008c4ebba8f07ef693ee",
"classMesh.html#a0b2f8f5c4f780602560b973aac9a19b0",
"classMeshBuilder_1_1UniteCloseParams.html#a00b350022c9d307c46533d150d0794af",
"classMeshLoad_1_1NamedMesh.html#a6f2b8c3fbcc632b73155e01ddc1d56b4",
"classMeshPart.html#a6bb9deb85f723756615e535517fb27ad",
"classMeshTopology.html#a36a6be63ddd2bbe7c7da8ca3cdcaa32d",
"classMoveMeshToVoxelMaxDerivSettings.html",
"classNesting_1_1SequentialNester.html#a40553eb4264c4ed0da75901d5a969bcb",
"classNoDefInit__MR__ObjId.html#ab14fffda08c5bf62791985be17685dbd",
"classObjBitSet.html",
"classObject.html#abbcaa3ef9898b768e8221f438fee3d36",
"classObjectGcode.html",
"classObjectLabel.html#ac357badef742d7288494bfb46889f21f",
"classObjectLinesHolder.html#a936074cd6e460dd227c7bf995da17a2a",
"classObjectMeshHolder.html#a07305e5e2c195c0a2a57562d04b6a1e4",
"classObjectPoints.html#a708ecc58505a01e5b4fe1eb915d1b8c9",
"classObjectVoxels.html#a11bb9a93455e03046611ab50f10617c6",
"classOffsetContoursOrigins.html#a49d5a4be3cffcd50f4eea181841549cc",
"classPixelBitSet.html#a6fb4d7eeb2c861bf2ca255b94ed0d188",
"classPlaneObject.html#a6b4d3472f7d3f2c50dbbae2391115e1d",
"classPointMeasurementObject.html#a5494c5c45a8d6bec97768fd9b3f979c3",
"classPointPair.html#a67caf869fd9b220be136ca577aab0689",
"classPolyline2.html#aa37edce126b456be5a7aa82b03ac282f",
"classPolylineUndirectedEdgeIterator.html",
"classQuadraticForm3f.html#ac56b693ccecc94075721eedab7a70309",
"classRectIndexer.html#a4b3f77e87744bd033510e0d16361bee9",
"classRingIterator__MR__NextEdgeSameOrigin.html#a2cfddb320a1da04c5151a53ce68688d0",
"classSetBitIterator.html",
"classSimpleVolumeMinMax.html#afbc23389db4676fdeb60bcb7cd288af6",
"classSphereObject.html#aa40302e1711808dda291be8c09ee17b8",
"classSymMatrix3__unsigned__char.html#a6ed853a962ae6cea312e4afd47d9f306",
"classSymMatrix4i64.html#a422e4248f15f71286cdcf942cd2b615d",
"classToolPathParams.html",
"classTriangulation.html#a0c3fb0718545c00b513be95842491240",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#af1dc7bd940cf18102ae6aa6bdbdddafd",
"classUndirectedEdgeBitSet.html#ae530578e0c0051e1d89d2644e2e27564",
"classUnionFind__MR__VertId.html#ac58eaed74617336a534f5a389f73e7a3",
"classVector3f.html#ae3f250c4f05e4a30f2a25a40439de79b",
"classVector__MR__AABBTreeWideLeafTri.html#a23d6383439cae18b94c1079b8ce51f69",
"classVector__MR__BoxedLeaf__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f.html#aa4d2e21757268cd1f8fe07d8e16aa671",
"classVector__MR__FaceBitSet__MR__GraphVertId.html#adab3471b206645a1c07c334cecb4ff55",
"classVector__MR__ICPGroupPairs__MR__Id__MR__ICPElemtTag.html#a2b5425dea6ec219f063f9987877f1be1",
"classVector__MR__MeshBuilder__VertSpan__MR__FaceId.html#a8cf3efd8411f9106d730875caf3f84c0",
"classVector__MR__NodeId__MR__NodeId.html#a58400c0c893a9fd13c7b9f8dde637381",
"classVector__MR__PixelId__MR__PixelId.html#a8858555fb341fee518ec0d6da57e168d",
"classVector__MR__TextureId__MR__TextureId.html#af189017e3518a2e75c725ab733bcb8cc",
"classVector__MR__Vector3f__MR__Id__MR__SurfaceDistanceStartTag.html",
"classVector__MR__Vector__std__vector__MR__ObjVertId__MR__Id__MR__ICPElemtTag__int.html#a4d793037f99e848fa4a9ff9ca74d5c19",
"classVector__MR__VoxelId__MR__FaceId.html#a8546a50a51a5b8c1b14e23f5c20fe0d3",
"classVector__double.html#ac2d141cf420041e6c51af05635bc97cb",
"classVector__int__MR__GraphEdgeId.html#aef4d5b6a7b5888edf63defd82a47b13c",
"classVector__std__array__MR__Vector3f__3__MR__FaceId.html#af958d7d5446004a1736609d78a9129ff",
"classVector__std__vector__MR__GraphEdgeId__MR__GraphVertId.html#a3a1c5f3793962fbb357216d65e3eef0d",
"classVertBitSet.html#a970f7a0ed6b4a4883c56a303a6a1c930",
"classVertMap.html#aa216d7c89c7c1c11f488a1d3edf95ff5",
"classViewportProperty__unsigned__char.html#ac8c23c868addda2d90bd9a1892af492a",
"classVoxelBitSet.html#aef8753d33f83faee9aa23f5d0ee0cdc2",
"classVoxelsVolumeInterpolatedAccessor__MR__VoxelsVolumeAccessor__MR__FunctionVolume.html",
"classZCompensateParams.html#a7c057d0281fbf64ab8209f26ae383832",
"classexpected__MR__ObjectPoints__std__string.html#a9e2fdcc204bfe718edfc539ba62311f0",
"classexpected__MR__VertColors__std__string.html#a566c357db1bc2b3f6573e70374896ea1",
"classexpected__std__vector__MR__VertBitSet__std__string.html#a3855101724dfaa373628c1f9de462d35",
"classphmap_1_1phmap__flat__hash__map__MR__GraphVertId__MR__GraphVertId__phmap__Hash__MR__GraphVead8e35b658dd9793a2004e8a6e1b406d.html#ae7ec75ba6194c5227dda5417bf43bcd0",
"classphmap_1_1phmap__flat__hash__map__MR__RegionId__MR__RegionId__phmap__Hash__MR__RegionId__phm34550766ac1bdc86ce860044f56dcbb6.html",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__FlowAggregator__Flows__phmap__Hash__MR__Ve3e4c11a889ca78c5d87818044367be39.html#aafaf4b4cf5dac140f771acf44f0b02cc",
"classphmap_1_1phmap__flat__hash__map__int__MR__Box3i__phmap__Hash__int32__t__phmap__EqualTo__int74cbf8ed92646216e04d9a5bc4d50201.html#a4fee23847f2b97bfa92dfa9762cbb66d",
"classstd__array__MR__SimpleVolumeMinMax__3.html#afacdb808bb6b31a0688c0dc535e6e55c",
"classstd__function__bool__from__MR__FaceId.html#a1728a75395c5e3c0c07ad2e4db5ed873",
"classstd__function__float__from__size__t__size__t.html#a525fafb453d85679b5649bff078d2fa9",
"classstd__optional__MR__BSplineCurve.html#a3205433c24f1c9d3ec2bd9cf4321af5d",
"classstd__optional__MR__Sphere3d.html#a41a3776033b25bc758bb001d18f0a364",
"classstd__pair__MR__Id__MR__SurfaceDistanceStartTag__bool.html#a1a160e699c896da1182282260692680c",
"classstd__pair__const__size__t__size__t.html#a30e85d76eb5e4acee6a41b267df216bb",
"classstd__shared__ptr__MR__ChangeDualMarchingCubesAction.html#ad0deccbf6e1f5fa3c7ce5eb0affded88",
"classstd__shared__ptr__MR__ChangeObjectAction.html#a534c331e79cabd6c1b35ffb2c3f77cff",
"classstd__shared__ptr__MR__ChangeSceneObjectsOrder.html#a015af448947ca1e435d178b6959049a9",
"classstd__shared__ptr__MR__HistoryAction.html#aa1f356f5037fdb2a7274551c08fd5b26",
"classstd__shared__ptr__MR__ObjectLabel.html#a6beeabea9036d76f2db68c8316b86deb",
"classstd__shared__ptr__MR__PointMeasurementObject.html#ae0c16f4edd8dd0cd13d85ea4843939b5",
"classstd__shared__ptr__const__MR__SceneRootObject.html#ad9c0e905470fb9e2a2f3fa98672eb52a",
"classstd__variant__MR__VertMap__phmap__flat__hash__map__MR__VertId__MR__VertId__phmap__Hash__MR_7c436a7d9d1d8cd49ca16ca6087df7f0.html#ad4bfe09da4e30c17e4b55bdecfccb563",
"classstd__vector__MR__BallPivotCandidate__MR__Allocator__MR__BallPivotCandidate.html#a6ba431327c29fed725ddb8160436ff61",
"classstd__vector__MR__Dipole__MR__Allocator__MR__Dipole.html#a540eadcc26fd10b13450d2faf96ead30",
"classstd__vector__MR__FaceBitSet__MR__Allocator__MR__FaceBitSet.html#a8fad1df7da88e2ba8166091aff73fd43",
"classstd__vector__MR__FloatGrid.html#a05210fa632bcf7ee5fc6a06d61ee4564",
"classstd__vector__MR__Heap__float__MR__GraphVertId__std__greater__float__Element.html#a1a99402708d7667a677b5aeaa179f7ac",
"classstd__vector__MR__LineSegm3f.html#a0807ccb11bdf8b0497c32cd8b33b0b68",
"classstd__vector__MR__MeshTriPoint.html#a0d97b0ac70d06896e5f0ca9b8633ba35",
"classstd__vector__MR__ObjVertId.html#a04448543c664517e11eb147f4d5c196a",
"classstd__vector__MR__PointsLoad__NamedCloud.html#a4b9b160208f5abd57eb8cb9ff5fd036f",
"classstd__vector__MR__TextureId__MR__Allocator__MR__TextureId.html#ab038c30fd753a61a00a0f9e12baceaee",
"classstd__vector__MR__Vector2d.html#abffa0448aaaf9e15a4d49ad1bb57c0b2",
"classstd__vector__MR__Vector3i__MR__Allocator__MR__Vector3i.html#aa7862d62ccb5caa0aa66c517c7fec5b3",
"classstd__vector__MR__VoxelId__MR__Allocator__MR__VoxelId.html#a17ee373fa92d7c83aefe1e7ebb4419b7",
"classstd__vector__double__MR__Allocator__double.html#a080f2d4d03faebf224772d9a7eb1250f",
"classstd__vector__std__array__MR__Vector3f__3.html#a4afbf5071f529afbd0a32158474a0660",
"classstd__vector__std__pair__MR__VertId__MR__VertId.html#a51c56fa1c2448f69ed022868c92d50d1",
"classstd__vector__std__shared__ptr__MR__ObjectMeshHolder.html#a63db2a953c4ca9b9ecf2535d4aaa53c7",
"classstd__vector__std__vector__MR__GraphEdgeId__MR__Allocator__std__vector__MR__GraphEdgeId.html#a18a8d1db0b66b8f0b89300681f0aeda3",
"classstd__vector__unsigned__char.html#ab0f76a451dfac7c273e7dc97f39dafc4",
"index_8d_8mts.html#a065ba4563c27af0b355e9d30a49334c1",
"index_8d_8mts.html#a28bcf020512784465a245a99418e54a5",
"index_8d_8mts.html#a4b466ac654141d321924524d47d83df7",
"index_8d_8mts.html#a6e9b7edba39638f22e51931a5571e5e4",
"index_8d_8mts.html#a90d346e4725643990f70eac705d8080b",
"index_8d_8mts.html#ab5cf89bcf5129883413dd2ade672647b",
"index_8d_8mts.html#adbc6fa5d180ebe56717e3d676951d401",
"namespaceCuda.html",
"namespaceMeshComponents.html#a6c192b728019f38d38d7125e6dcab825",
"namespacePlanarTriangulation.html#ae37268ac29c04b0b6bf9ba06d7fb7ecca976691bbe99bbb40d89b9cbdca3e3df2",
"namespacemembers_eval.html"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';